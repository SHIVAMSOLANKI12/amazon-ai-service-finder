import { NextResponse } from "next/server";
import Groq from "groq-sdk";

export async function POST(req: Request) {
  try {
    const { answers, determinedProfile, profileScores } = await req.json();

    const apiKey = process.env.GROQ_API_KEY;

    if (!apiKey || apiKey === 'gsk_your_key_here' || apiKey === '') {
      // Fallback for demo purposes if API key is missing
      return NextResponse.json({
        profileType: determinedProfile,
        summary: "Neural analysis suggests a specialized architecture based on your responses. (Demo Mode: Add GROQ_API_KEY for AI analysis)",
        matchPercentage: 94,
        insights: ["Your technical agility is above the ecosystem average.", "You would benefit most from automated infrastructure."],
        recommendedServices: [
          { name: "AWS Cloud", icon: "Cloud", explanation: "High-performance infrastructure for your specific workload." },
          { name: "Amazon Prime", icon: "Zap", explanation: "All-in-one lifestyle and logistics optimization." }
        ],
        reasoning: ["Matched based on your high technical score.", "Suggested for lifestyle optimization."]
      });
    }

    const groq = new Groq({ apiKey });

    const prompt = `
      As an expert Amazon Ecosystem Consultant, analyze these quiz results and provide a professional recommendation.
      
      User Persona: ${determinedProfile}
      Scores: ${JSON.stringify(profileScores)}
      Answers: ${JSON.stringify(answers)}

      Return a JSON object exactly in this format:
      {
        "profileType": "Brief professional title for the user",
        "summary": "A 2-3 sentence executive summary of why these services fit them",
        "matchPercentage": "A number between 85 and 99 representing the fit",
        "insights": ["Personalized insight 1", "Personalized insight 2"],
        "recommendedServices": [
          {
            "name": "Service Name", 
            "icon": "Cloud|Store|Package|Book|Headphones|Zap|Mic|Briefcase",
            "explanation": "Brief explanation of how this specific service helps them"
          }
        ],
        "reasoning": ["Detailed reason 1", "Detailed reason 2", "Detailed reason 3"]
      }

      Focus on these Amazon services: AWS, Amazon Prime, Kindle, Alexa, Audible, Amazon Business, Prime Video, Seller Central, FBA.
      Only return the JSON object.
    `;


    const completion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a professional AI consultant specialized in the Amazon product and service ecosystem. You must always return valid JSON.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      model: "llama-3.3-70b-versatile",
      response_format: { type: "json_object" },
    });

    const aiResponse = JSON.parse(completion.choices[0]?.message?.content || "{}");

    return NextResponse.json(aiResponse);
  } catch (error: any) {
    console.error("Groq API Error Detail:", {
      message: error.message,
      name: error.name,
      status: error.status,
      headers: error.headers
    });
    return NextResponse.json({ 
      error: "AI Generation failed", 
      details: error.message 
    }, { status: 500 });
  }
}
