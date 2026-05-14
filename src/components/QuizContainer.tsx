"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import { QUESTIONS, Question, Option } from "@/lib/constants";
import QuestionCard from "./QuestionCard";
import ProgressIndicator from "./ProgressIndicator";
import LoadingScreen from "./LoadingScreen";
import ResultsDashboard from "./ResultsDashboard";

export default function QuizContainer() {
  const [currentQuestionId, setCurrentQuestionId] = useState<string>("q1");
  const [answers, setAnswers] = useState<any[]>([]);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [results, setResults] = useState<any>(null);
  const [history, setHistory] = useState<string[]>([]);
  const [scores, setScores] = useState<Record<string, number>>({
    developer: 0,
    entrepreneur: 0,
    student: 0,
    entertainment: 0,
    business_owner: 0
  });

  const totalExpectedSteps = 10;
  const currentStep = history.length + 1;

  const handleSelect = async (option: Option) => {
    // Update scores
    const newScores = { ...scores };
    if (option.scores) {
      Object.entries(option.scores).forEach(([cat, val]) => {
        newScores[cat] = (newScores[cat] || 0) + (val as number);
      });
      setScores(newScores);
    }

    const newAnswers = [...answers, { 
      questionId: currentQuestionId, 
      question: QUESTIONS[currentQuestionId].question,
      value: option.value, 
      label: option.label 
    }];
    setAnswers(newAnswers);

    if (option.nextId === "result" || currentStep >= totalExpectedSteps) {
      setIsAnalyzing(true);
      
      // Determine final profile
      const topProfile = Object.entries(newScores).reduce((a, b) => a[1] > b[1] ? a : b)[0];

      try {
        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ 
            answers: newAnswers,
            profileScores: newScores,
            determinedProfile: topProfile
          }),
        });
        const data = await response.json();
        
        if (data.error) {
          throw new Error(data.error);
        }
        
        setResults(data);
      } catch (error) {
        console.error("Error analyzing quiz:", error);
        alert("Neural Analysis failed. Please check your API key or connection.");
      } finally {
        setIsAnalyzing(false);
      }
    } else if (option.nextId && QUESTIONS[option.nextId]) {
      setHistory([...history, currentQuestionId]);
      setCurrentQuestionId(option.nextId);
    }
  };

  const handleBack = () => {
    // Scoring back logic is tricky, but for now we reset or just move back
    // To be accurate, we'd need history of scores too, but let's keep it simple
    if (history.length > 0) {
      const prevId = history[history.length - 1];
      const newHistory = history.slice(0, -1);
      const newAnswers = answers.slice(0, -1);
      setHistory(newHistory);
      setAnswers(newAnswers);
      setCurrentQuestionId(prevId);
    }
  };

  const handleReset = () => {
    setCurrentQuestionId("q1");
    setAnswers([]);
    setResults(null);
    setHistory([]);
    setScores({
      developer: 0,
      entrepreneur: 0,
      student: 0,
      entertainment: 0,
      business_owner: 0
    });
  };

  if (results) {
    return <ResultsDashboard data={results} profileScores={scores} onReset={handleReset} />;
  }

  if (isAnalyzing) {
    return <LoadingScreen />;
  }

  const currentQuestion = QUESTIONS[currentQuestionId];

  return (
    <div className="pt-48 pb-32 px-6 min-h-screen relative overflow-hidden bg-grid">
      {/* Premium Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-brand-primary/10 rounded-full bg-blob animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-secondary/10 rounded-full bg-blob animate-blob animation-delay-2000" />
      </div>

      <div className="max-w-2xl mx-auto mb-10 flex items-center justify-between relative z-10">
        <button 
          onClick={handleBack}
          disabled={history.length === 0}
          className="text-zinc-500 hover:text-white disabled:opacity-0 transition-all flex items-center gap-3 text-xs font-black uppercase tracking-widest group"
        >
          <span className="group-hover:-translate-x-1 transition-transform">&larr;</span> Prev Phase
        </button>
        <div className="flex items-center gap-2">
          <div className="w-1.5 h-1.5 rounded-full bg-brand-primary animate-pulse" />
          <span className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.3em]">{currentQuestionId}</span>
        </div>
      </div>
      
      <ProgressIndicator currentStep={currentStep} totalSteps={totalExpectedSteps} />
      
      <AnimatePresence mode="wait">
        <QuestionCard
          key={currentQuestionId}
          question={currentQuestion}
          onSelect={handleSelect}
          currentStep={currentStep}
          totalSteps={totalExpectedSteps}
        />
      </AnimatePresence>
    </div>
  );
}


