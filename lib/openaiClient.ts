import OpenAI from 'openai';

// Initialize OpenAI client with Emergent Universal Key
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
  dangerouslyAllowBrowser: false, // Keep API calls server-side only
});

export default openai;

// Mock responses for fallback when API is unavailable
export const mockResponses = {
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

export function getRandomMockResponse(category: keyof typeof mockResponses): string {
  const responses = mockResponses[category];
  return responses[Math.floor(Math.random() * responses.length)];
}