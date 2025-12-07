import { NextResponse } from 'next/server';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Mock responses for fallback
const mockResponses = {
  career: [
    "Based on your profile, I recommend focusing on these high-demand areas: Software Development, Digital Marketing, and Data Analytics. Let me help you create a personalized learning path.",
    "Your skills align well with the tech industry. I suggest exploring roles in web development, UI/UX design, or project management. Would you like to see job opportunities?",
    "Great! Let's build your resume together. I'll help highlight your strengths and create a compelling narrative for recruiters."
  ],
  scam: [
    "⚠️ This appears to be a potential scam. Red flags: Upfront payment required, unrealistic salary promises, and no company verification. Always verify companies on official registries.",
    "This job posting looks legitimate! ✅ The company is registered, has verified reviews, and follows standard hiring practices. However, always do your own research before sharing personal information.",
    "Let me analyze this news article... After checking multiple sources, this appears to be misinformation. Here are 3 credible sources that debunk this claim."
  ],
  civic: [
    "As a citizen, you have the right to information under the RTI Act. Let me guide you through filing an RTI application step by step.",
    "The Pradhan Mantri Mudra Yojana (PMMY) offers loans up to ₹10 lakh for small businesses. Here's how to apply and what documents you need.",
    "If you've witnessed corruption, you can file a complaint with the Central Vigilance Commission. I'll explain the process and help you document your case properly."
  ],
  mentor: [
    "Let's set some SMART goals for this month! What area would you like to focus on: Career growth, Personal development, or Financial planning?",
    "I see you've been consistent with your learning goals! 🌟 You've completed 3 courses this month. How about we tackle that certification you mentioned?",
    "Remember: Progress over perfection. Let's break down that big goal into smaller, achievable steps. What's one thing you can do today?"
  ],
  awareness: [
    "Corruption hurts everyone. Here are 5 ways to fight corruption in your community: 1) Report incidents anonymously 2) Use RTI 3) Support transparency initiatives 4) Vote wisely 5) Spread awareness.",
    "The Whistleblower Protection Act protects those who report corruption. Your identity is kept confidential. Would you like to know more about the reporting process?",
    "Good governance starts with informed citizens. Let me explain how government tenders work and how you can monitor public spending in your area."
  ]
};

function getRandomMockResponse(category) {
  const responses = mockResponses[category] || mockResponses['career']; // Fallback to career if invalid category
  return responses[Math.floor(Math.random() * responses.length)];
}

// POST /api/chat - AI Chat endpoint
export async function POST(request) {
  try {
    const { messages, category = 'career' } = await request.json();

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      );
    }

    // System prompts for different categories
    const systemPrompts = {
      career: "You are a Youth Career Co-Pilot AI. Help users with job search, resume building, interview prep, skill development, and career guidance. Be encouraging, practical, and provide actionable advice.",
      scam: "You are a Scam & Safety Detector AI. Analyze job postings, news articles, and online content for potential scams, fake news, and fraudulent activities. Provide clear warnings and verification steps.",
      civic: "You are a Civic Rights & Schemes AI Bot. Help users understand their legal rights, government schemes, RTI process, and civic procedures. Be informative and guide them step-by-step.",
      mentor: "You are an AI Mentor for Personal Growth. Help users set goals, track progress, develop good habits, and overcome challenges. Be supportive, motivational, and practical.",
      awareness: "You are an Anti-Corruption Awareness AI. Educate users about corruption, transparency, whistleblower protection, and good governance. Empower them to fight corruption legally and safely."
    };

    try {
      // Try to use OpenAI API
      const completion = await openai.chat.completions.create({
        model: 'gpt-4o-mini',
        messages: [
          { role: 'system', content: systemPrompts[category] || systemPrompts.career },
          ...messages
        ],
        temperature: 0.7,
        max_tokens: 500,
      });

      return NextResponse.json({
        message: completion.choices[0].message.content,
        source: 'openai'
      });
    } catch (apiError) {
      console.error('OpenAI API Error:', apiError);
      
      // Fallback to mock response
      const mockMessage = getRandomMockResponse(category);
      return NextResponse.json({
        message: mockMessage,
        source: 'mock',
        note: 'Using mock response (API unavailable)'
      });
    }
  } catch (error) {
    console.error('Chat API Error:', error);
    return NextResponse.json(
      { error: 'Internal server error', details: error.message },
      { status: 500 }
    );
  }
}

// GET /api/health - Health check
export async function GET(request) {
  const url = new URL(request.url);
  
  if (url.pathname === '/api/health') {
    return NextResponse.json({
      status: 'ok',
      timestamp: new Date().toISOString(),
      service: 'Youth SuperPower API'
    });
  }

  return NextResponse.json(
    { error: 'Not found' },
    { status: 404 }
  );
}