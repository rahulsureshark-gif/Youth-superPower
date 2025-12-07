'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { 
  Sparkles, 
  Shield, 
  Scale, 
  Target, 
  AlertTriangle,
  Briefcase,
  GraduationCap,
  FileText,
  TrendingUp,
  ChevronRight,
  CheckCircle2
} from 'lucide-react';

export default function LandingPage() {
  const router = useRouter();

  const features = [
    {
      icon: <Briefcase className="w-8 h-8" />,
      title: "Career Co-Pilot AI",
      description: "Smart job matching, resume building, interview prep, and personalized career guidance powered by AI.",
      gradient: "from-purple-500 to-pink-500"
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: "Scam & Safety Detector",
      description: "Detect fake jobs, identify scams, and verify news authenticity. Stay safe in the digital world.",
      gradient: "from-blue-500 to-cyan-500"
    },
    {
      icon: <Scale className="w-8 h-8" />,
      title: "Civic Rights AI Bot",
      description: "Understand your rights, access government schemes, file RTI, and navigate civic processes easily.",
      gradient: "from-green-500 to-emerald-500"
    },
    {
      icon: <Target className="w-8 h-8" />,
      title: "AI Mentor & Progress",
      description: "Set goals, track progress, build habits, and get personalized guidance for personal growth.",
      gradient: "from-orange-500 to-red-500"
    },
    {
      icon: <AlertTriangle className="w-8 h-8" />,
      title: "Anti-Corruption Awareness",
      description: "Learn about corruption, report incidents safely, and become an agent of change in your community.",
      gradient: "from-indigo-500 to-purple-500"
    }
  ];

  const stats = [
    { value: "12,345+", label: "Youth Empowered" },
    { value: "5,678", label: "Jobs Matched" },
    { value: "1,234", label: "Scams Detected" },
    { value: "890", label: "Goals Achieved" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#050510] via-[#070818] to-[#0a0a1f]">
      {/* Navigation */}
      <nav className="border-b border-white/10 backdrop-blur-md fixed top-0 w-full z-50">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Sparkles className="w-6 h-6 text-purple-400" />
              <span className="text-xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent">
                Youth SuperPower
              </span>
            </div>
            <div className="flex items-center space-x-4">
              <Button 
                variant="ghost" 
                className="text-gray-300 hover:text-white"
                onClick={() => router.push('/login')}
              >
                Login
              </Button>
              <Button 
                className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white"
                onClick={() => router.push('/signup')}
              >
                Sign Up Free
              </Button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left: Text Content */}
            <div className="space-y-6">
              <div className="inline-block">
                <span className="px-4 py-2 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-300 text-sm font-medium">
                  ✨ AI-Powered Platform for Youth
                </span>
              </div>
              <h1 className="text-5xl md:text-6xl font-bold text-white leading-tight">
                AI Co-Pilot for
                <span className="bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent"> Youth Empowerment</span>
              </h1>
              <p className="text-xl text-gray-400 leading-relaxed">
                Navigate your career, stay safe from scams, understand your rights, and achieve your goals with AI-powered guidance.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white text-lg px-8 py-6"
                  onClick={() => router.push('/dashboard')}
                >
                  Launch AI Dashboard
                  <ChevronRight className="ml-2 w-5 h-5" />
                </Button>
                <Button 
                  size="lg"
                  variant="outline"
                  className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 text-lg px-8 py-6"
                >
                  View Features
                </Button>
              </div>
            </div>

            {/* Right: Interactive Card */}
            <div className="relative">
              <Card className="bg-white/5 backdrop-blur-xl border-white/10 rounded-2xl p-8 shadow-2xl hover:shadow-purple-500/20 transition-all duration-300">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-white font-semibold text-lg">Job Match Score</h3>
                    <span className="text-3xl font-bold bg-gradient-to-r from-green-400 to-emerald-400 bg-clip-text text-transparent">86%</span>
                  </div>
                  
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300 text-sm">Resume optimized for ATS</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300 text-sm">Skills match: React, Node.js, Python</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-gray-300 text-sm">5 jobs match your profile</span>
                    </div>
                  </div>

                  <div className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 rounded-xl p-4 border border-purple-500/20">
                    <div className="flex items-start space-x-3">
                      <div className="bg-purple-500/20 rounded-lg p-2">
                        <Sparkles className="w-5 h-5 text-purple-400" />
                      </div>
                      <div>
                        <p className="text-white text-sm font-medium">AI Suggestion</p>
                        <p className="text-gray-400 text-xs mt-1">Add &quot;AWS&quot; certification to boost your score by 12%</p>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>

              {/* Floating elements */}
              <div className="absolute -z-10 top-1/4 -right-12 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl"></div>
              <div className="absolute -z-10 bottom-1/4 -left-12 w-72 h-72 bg-cyan-500/20 rounded-full blur-3xl"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">Powerful AI Tools for Every Need</h2>
            <p className="text-xl text-gray-400">Everything you need to succeed in one platform</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <Card 
                key={index}
                className="bg-white/5 backdrop-blur-xl border-white/10 rounded-2xl p-6 hover:bg-white/10 transition-all duration-300 group cursor-pointer"
              >
                <div className={`inline-flex p-3 rounded-xl bg-gradient-to-r ${feature.gradient} bg-opacity-10 mb-4 group-hover:scale-110 transition-transform`}>
                  <div className="text-white">{feature.icon}</div>
                </div>
                <h3 className="text-white font-semibold text-xl mb-2">{feature.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{feature.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-white mb-4">How It Works</h2>
            <p className="text-xl text-gray-400">Get started in 3 simple steps</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center text-white text-2xl font-bold">
                1
              </div>
              <h3 className="text-white font-semibold text-xl">Create Your Account</h3>
              <p className="text-gray-400">Sign up for free in seconds. No credit card required.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center text-white text-2xl font-bold">
                2
              </div>
              <h3 className="text-white font-semibold text-xl">Choose Your Tool</h3>
              <p className="text-gray-400">Select from 5 powerful AI tools based on your needs.</p>
            </div>

            <div className="text-center space-y-4">
              <div className="mx-auto w-16 h-16 rounded-full bg-gradient-to-r from-green-500 to-emerald-500 flex items-center justify-center text-white text-2xl font-bold">
                3
              </div>
              <h3 className="text-white font-semibold text-xl">Get AI-Powered Help</h3>
              <p className="text-gray-400">Chat with AI and get instant, personalized guidance.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto">
          <Card className="bg-gradient-to-r from-purple-500/10 to-cyan-500/10 backdrop-blur-xl border-purple-500/20 rounded-2xl p-12">
            <div className="grid md:grid-cols-4 gap-8 text-center">
              {stats.map((stat, index) => (
                <div key={index}>
                  <div className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-cyan-400 bg-clip-text text-transparent mb-2">
                    {stat.value}
                  </div>
                  <div className="text-gray-400">{stat.label}</div>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6">
        <div className="container mx-auto text-center">
          <h2 className="text-4xl font-bold text-white mb-6">Ready to Unlock Your SuperPower?</h2>
          <p className="text-xl text-gray-400 mb-8">Join thousands of youth taking control of their future with AI</p>
          <Button 
            size="lg"
            className="bg-gradient-to-r from-purple-500 to-cyan-500 hover:from-purple-600 hover:to-cyan-600 text-white text-lg px-12 py-6"
            onClick={() => router.push('/signup')}
          >
            Get Started for Free
            <ChevronRight className="ml-2 w-5 h-5" />
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-8 px-6">
        <div className="container mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-2 mb-4 md:mb-0">
              <Sparkles className="w-5 h-5 text-purple-400" />
              <span className="text-gray-400">Youth SuperPower © 2025. Empowering Youth with AI.</span>
            </div>
            <div className="text-gray-500 text-sm">
              Built with ❤️ for the next generation
            </div>
          </div>
          <div className="mt-4 text-center text-xs text-gray-500">
            Disclaimer: This platform provides AI-powered guidance for informational purposes. Always verify important information with official sources.
          </div>
        </div>
      </footer>
    </div>
  );
}