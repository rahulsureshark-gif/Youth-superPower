'use client';

import { useState, useEffect, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from '@/lib/firebaseClient';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { 
  Sparkles, 
  Briefcase, 
  Shield, 
  Scale, 
  Target, 
  AlertTriangle,
  Send,
  LogOut,
  Home,
  Loader2,
  User,
  Bot
} from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('career');
  const [messages, setMessages] = useState({
    career: [],
    scam: [],
    civic: [],
    mentor: [],
    awareness: []
  });
  const [input, setInput] = useState('');
  const [isSending, setIsSending] = useState(false);
  const scrollRef = useRef(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
        setLoading(false);
      } else {
        router.push('/login');
      }
    });

    return () => unsubscribe();
  }, [router]);

  useEffect(() => {
    // Auto-scroll to bottom when new messages arrive
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, activeTab]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error('Logout error:', error);
    }
  };

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!input.trim() || isSending) return;

    const userMessage = input.trim();
    setInput('');
    setIsSending(true);

    // Add user message
    setMessages(prev => ({
      ...prev,
      [activeTab]: [...prev[activeTab], { role: 'user', content: userMessage }]
    }));

    try {
      // Call API
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [
            ...messages[activeTab],
            { role: 'user', content: userMessage }
          ],
          category: activeTab
        })
      });

      const data = await response.json();

      // Add AI response
      setMessages(prev => ({
        ...prev,
        [activeTab]: [
          ...prev[activeTab],
          { 
            role: 'assistant', 
            content: data.message,
            source: data.source 
          }
        ]
      }));
    } catch (error) {
      console.error('Chat error:', error);
      setMessages(prev => ({
        ...prev,
        [activeTab]: [
          ...prev[activeTab],
          { 
            role: 'assistant', 
            content: 'Sorry, I encountered an error. Please try again.',
            isError: true
          }
        ]
      }));
    } finally {
      setIsSending(false);
    }
  };

  const tabs = [
    {
      id: 'career',
      name: 'Career Co-Pilot',
      icon: <Briefcase className="w-5 h-5" />,
      gradient: 'from-purple-500 to-pink-500',
      description: 'Job search, resume building, interview prep'
    },
    {
      id: 'scam',
      name: 'Scam & Safety',
      icon: <Shield className="w-5 h-5" />,
      gradient: 'from-blue-500 to-cyan-500',
      description: 'Detect fake jobs, verify news, stay safe'
    },
    {
      id: 'civic',
      name: 'Civic & Rights',
      icon: <Scale className="w-5 h-5" />,
      gradient: 'from-green-500 to-emerald-500',
      description: 'Know your rights, access schemes, file RTI'
    },
    {
      id: 'mentor',
      name: 'AI Mentor',
      icon: <Target className="w-5 h-5" />,
      gradient: 'from-orange-500 to-red-500',
      description: 'Goal setting, habit tracking, personal growth'
    },
    {
      id: 'awareness',
      name: 'Anti-Corruption',
      icon: <AlertTriangle className="w-5 h-5" />,
      gradient: 'from-indigo-500 to-purple-500',
      description: 'Report corruption, learn about transparency'
    }
  ];

  const getWelcomeMessage = (tabId) => {
    const welcomeMessages = {
      career: "👋 Hi! I'm your Career Co-Pilot. I can help you with job search, resume building, interview preparation, and career guidance. What would you like to work on today?",
      scam: "🛡️ Hello! I'm your Scam & Safety Detector. I can analyze job postings, verify news articles, and help you identify potential scams. Share anything you'd like me to check!",
      civic: "⚖️ Welcome! I'm your Civic Rights Assistant. I can help you understand your legal rights, access government schemes, and navigate civic processes. How can I assist you?",
      mentor: "🎯 Hey there! I'm your AI Mentor. Let's work on your personal growth together. I can help you set goals, build habits, and track your progress. What's on your mind?",
      awareness: "🚨 Hi! I'm your Anti-Corruption Awareness Assistant. I can help you understand corruption issues, report incidents safely, and promote transparency. What would you like to know?"
    };
    return welcomeMessages[tabId] || "";
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#050510] via-[#070818] to-[#0a0a1f] flex items-center justify-center">
        <Loader2 className="w-8 h-8 text-purple-400 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050510] via-[#070818] to-[#0a0a1f] flex">
      {/* Sidebar */}
      <div className="w-80 border-r border-white/10 bg-black/20 backdrop-blur-xl flex flex-col">
        {/* Logo */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
              Youth SuperPower
            </span>
          </div>
        </div>

        {/* Navigation */}
        <ScrollArea className="flex-1 p-4">
          <div className="space-y-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-white/10 border border-white/20'
                    : 'hover:bg-white/5 border border-transparent'
                }`}
              >
                <div className="flex items-start space-x-3">
                  <div className={`p-2 rounded-lg bg-gradient-to-r ${tab.gradient} bg-opacity-20`}>
                    <div className="text-white">{tab.icon}</div>
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-white font-medium text-sm">{tab.name}</h3>
                    <p className="text-gray-400 text-xs mt-1">{tab.description}</p>
                  </div>
                </div>
              </button>
            ))}
          </div>
        </ScrollArea>

        {/* User Section */}
        <div className="p-4 border-t border-white/10">
          <div className="bg-white/5 rounded-xl p-4 mb-3">
            <div className="flex items-center space-x-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-r from-purple-500 to-cyan-500 flex items-center justify-center">
                <User className="w-5 h-5 text-white" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-white text-sm font-medium truncate">{user?.email}</p>
                <p className="text-gray-400 text-xs">Youth Member</p>
              </div>
            </div>
          </div>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5"
            onClick={() => router.push('/')}
          >
            <Home className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          <Button
            variant="ghost"
            className="w-full justify-start text-gray-400 hover:text-white hover:bg-white/5 mt-2"
            onClick={handleLogout}
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="border-b border-white/10 bg-black/20 backdrop-blur-xl p-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-white">
                {tabs.find(t => t.id === activeTab)?.name}
              </h1>
              <p className="text-gray-400 text-sm mt-1">
                {tabs.find(t => t.id === activeTab)?.description}
              </p>
            </div>
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col">
          <ScrollArea className="flex-1 p-6" ref={scrollRef}>
            <div className="max-w-4xl mx-auto space-y-4">
              {messages[activeTab].length === 0 && (
                <Card className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-xl border-purple-500/20 rounded-2xl p-8">
                  <div className="flex items-start space-x-4">
                    <div className="bg-purple-500/20 rounded-full p-3">
                      <Bot className="w-6 h-6 text-purple-400" />
                    </div>
                    <div className="flex-1">
                      <p className="text-white leading-relaxed">
                        {getWelcomeMessage(activeTab)}
                      </p>
                    </div>
                  </div>
                </Card>
              )}

              {messages[activeTab].map((message, index) => (
                <div
                  key={index}
                  className={`flex ${message.role === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  {message.role === 'assistant' && (
                    <div className="flex items-start space-x-3 max-w-3xl">
                      <div className="bg-purple-500/20 rounded-full p-2 mt-1">
                        <Bot className="w-5 h-5 text-purple-400" />
                      </div>
                      <Card className={`bg-white/5 backdrop-blur-xl border-white/10 rounded-2xl p-4 ${
                        message.isError ? 'border-red-500/20' : ''
                      }`}>
                        <p className="text-white leading-relaxed whitespace-pre-wrap">
                          {message.content}
                        </p>
                        {message.source === 'mock' && (
                          <p className="text-xs text-gray-500 mt-2">
                            💡 Demo mode - using sample response
                          </p>
                        )}
                      </Card>
                    </div>
                  )}

                  {message.role === 'user' && (
                    <Card className="bg-gradient-to-r from-purple-500 to-cyan-500 rounded-2xl p-4 max-w-xl">
                      <p className="text-white leading-relaxed">{message.content}</p>
                    </Card>
                  )}
                </div>
              ))}

              {isSending && (
                <div className="flex justify-start">
                  <div className="flex items-start space-x-3">
                    <div className="bg-purple-500/20 rounded-full p-2 mt-1">
                      <Bot className="w-5 h-5 text-purple-400" />
                    </div>
                    <Card className="bg-white/5 backdrop-blur-xl border-white/10 rounded-2xl p-4">
                      <div className="flex items-center space-x-2">
                        <Loader2 className="w-4 h-4 text-purple-400 animate-spin" />
                        <span className="text-gray-400 text-sm">Thinking...</span>
                      </div>
                    </Card>
                  </div>
                </div>
              )}
            </div>
          </ScrollArea>

          {/* Input Area */}
          <div className="border-t border-white/10 bg-black/20 backdrop-blur-xl p-6">
            <form onSubmit={handleSendMessage} className="max-w-4xl mx-auto">
              <div className="flex items-center space-x-4">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  disabled={isSending}
                  className="flex-1 bg-white/5 border-white/10 text-white h-12 focus:border-purple-500 focus:ring-purple-500"
                />
                <Button
                  type="submit"
                  disabled={!input.trim() || isSending}
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white h-12 px-6"
                >
                  {isSending ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <Send className="w-5 h-5" />
                  )}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
