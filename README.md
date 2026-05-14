# 🚀 Amazon AI Service Finder

A premium, production-ready AI-powered recommendation engine that helps users discover the perfect Amazon services for their specific needs. Built with a high-end SaaS aesthetic and adaptive neural logic.

![Premium UI Mockup](https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=1600)

## ✨ Features

- **Adaptive Neural Quiz**: 10-step interactive experience that branches dynamically based on user identity (Developer, Entrepreneur, Student, etc.).
- **Weighted Scoring Engine**: Sophisticated backend logic that calculates user personas in real-time.
- **Groq AI Integration**: Powered by `llama-3.3-70b-versatile` for expert-level ecosystem consulting.
- **Premium SaaS UI**: 
  - Futuristic Dark Theme with Glassmorphism.
  - Animated background blobs and technical grid overlays.
  - Smooth page transitions using Framer Motion.
- **Analytics Dashboard**:
  - Animated "Match Score" ring.
  - Neural distribution charts.
  - AI-generated personalized insights and architectural reasoning.
- **Mobile Responsive**: Optimized for high-end experiences across all devices.

## 🛠️ Tech Stack

- **Framework**: [Next.js 15 (App Router)](https://nextjs.org/)
- **Styling**: [Tailwind CSS v4](https://tailwindcss.com/)
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **AI Engine**: [Groq SDK](https://groq.com/) (Llama 3.3 70B)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Language**: [TypeScript](https://www.typescriptlang.org/)

## 📂 Folder Structure

```text
src/
├── app/
│   ├── api/analyze/      # Groq AI Integration Route
│   ├── quiz/             # Main Quiz Page
│   ├── globals.css       # Premium Design System & Keyframes
│   └── layout.tsx        # Root Layout with Navbar
├── components/
│   ├── Navbar.tsx        # Glassmorphism Header
│   ├── QuizContainer.tsx # State Management & Scoring Logic
│   ├── QuestionCard.tsx  # Animated Interactive Cards
│   ├── ResultsDashboard.tsx # AI Analytics UI
│   └── LoadingScreen.tsx # Animated Brain Processing UI
├── lib/
│   ├── constants.ts      # Quiz Questions & Branching Logic
│   └── utils.ts          # Tailwind Class Merging
└── ...
```

## ⚙️ Setup Instructions

### 1. Clone the repository
```bash
git clone https://github.com/your-username/amazon-ai-finder.git
cd amazon-ai-finder
```

### 2. Install dependencies
```bash
npm install
```

### 3. Environment Configuration
Create a `.env.local` file in the root directory:
```env
GROQ_API_KEY=your_groq_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) to view the application.

## 🧠 AI Workflow Explanation

1. **Phase 1: Diagnostic**: User answers initial identity questions.
2. **Phase 2: Pivot**: The engine branches into specialized paths (e.g., Cloud-native path for Devs).
3. **Phase 3: Synthesis**: Each answer contributes weighted points to 5 categories (Developer, Entrepreneur, Student, Entertainment, Business Owner).
4. **Phase 4: Inference**: The top-scoring category is sent to Groq AI via a specialized system prompt.
5. **Phase 5: Output**: Groq generates a structured JSON response containing match percentage, reasoning, and tailored Amazon service explanations.

## 🚀 Deployment

The easiest way to deploy is using [Vercel](https://vercel.com/):

1. Push your code to GitHub.
2. Connect the repository to Vercel.
3. Add the `GROQ_API_KEY` to the Vercel Environment Variables.
4. Deploy!

## 🔮 Future Improvements

- [ ] **Multi-region AI**: Support for more LLM providers (OpenAI, Anthropic).
- [ ] **Auth Integration**: Save user results to a profile using Supabase/Clerk.
- [ ] **PDF Export**: Generate a downloadable "Architecture Blueprint" PDF.
- [ ] **Comparison Mode**: Compare two different Amazon service stacks.

---
Built with ❤️ for the future of AI Search.
