import { createFileRoute, Link } from '@tanstack/react-router'
import {
  ArrowRight,
  BarChart2,
  Brain,
  MessageSquare,
  Sparkles,
  Zap,
  Lock,
} from 'lucide-react'
import { useState } from 'react'

export const Route = createFileRoute('/')({
  component: RouteComponent,
})

function RouteComponent() {
  const [email, setEmail] = useState('')

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-neutral-950/80 backdrop-blur-xl border-b border-neutral-800/50 z-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div
                className="w-8 h-8 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
              >
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <span className="text-lg font-semibold">Stockiai</span>
            </div>

            <div className="flex items-center gap-4">
             <Link to='/auth/sign-in'>
              <button className="cursor-pointer px-4 py-2 text-sm font-medium text-neutral-300 hover:text-white transition-colors">
                Login
              </button></Link>
              <Link to ="/auth/sign-up">
              <button className="cursor-pointer px-5 py-2 text-sm font-medium bg-white text-black rounded-lg hover:bg-neutral-200 transition-colors">
                Get Started
              </button>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-4xl mx-auto">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-neutral-900 border border-neutral-800 rounded-full mb-8">
              <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
              <span className="text-sm text-neutral-300">
                AI-Powered Market Intelligence
              </span>
            </div>

            <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
              Your Personal
              <br />
              <span style={{ color: 'oklch(0.76 0.12 187.7)' }}>
                Market Assistant
              </span>
            </h1>

            <p className="text-xl text-neutral-400 mb-10 max-w-2xl mx-auto leading-relaxed">
              Chat with our AI to get instant insights on stock prices, market
              trends, and percentage changes. No complex charts, just simple
              conversations.
            </p>

            <Link to = "/auth/sign-up">
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
              <button className="px-8 py-4 bg-white text-black rounded-xl font-medium hover:bg-neutral-200 transition-all flex items-center justify-center gap-2 group">
                Start Chatting Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
            </Link>

            {/* Demo Chat Preview */}
            <div className="max-w-3xl mx-auto bg-neutral-900/50 backdrop-blur-sm border border-neutral-800 rounded-2xl p-8 shadow-2xl">
              <div className="space-y-4">
                <div className="flex gap-3">
                  <div
                    className="w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0"
                    style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
                  >
                    <Sparkles className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1 bg-neutral-800 border border-neutral-700 rounded-2xl rounded-tl-sm px-4 py-3">
                    <p className="text-sm text-neutral-300">
                      What's the current price of Apple?
                    </p>
                  </div>
                </div>

                <div className="flex gap-3 justify-end">
                  <div className="flex-1 max-w-md bg-white text-black rounded-2xl rounded-tr-sm px-4 py-3">
                    <p className="text-sm">
                      Apple (AAPL) is currently at $185.23, up 2.4% today.
                    </p>
                  </div>
                  <div className="w-8 h-8 bg-neutral-800 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="w-4 h-4 bg-neutral-600 rounded-full" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 px-6 lg:px-8 bg-neutral-900/30">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Everything in One Place
            </h2>
            <p className="text-lg text-neutral-400 max-w-2xl mx-auto">
              Powerful features designed to make market analysis simple and
              accessible
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: <MessageSquare className="w-6 h-6 text-white" />,
                title: 'Natural Conversations',
                desc: 'Ask questions in plain English. No need to learn complex interfaces or terminology.',
              },
              {
                icon: <Zap className="w-6 h-6 text-white" />,
                title: 'Instant Responses',
                desc: 'Get real-time answers about prices, changes, and trends in seconds.',
              },
              {
                icon: <Brain className="w-6 h-6 text-white" />,
                title: 'Smart Insights',
                desc: 'AI-powered analysis that helps you understand market movements better.',
              },
              {
                icon: <BarChart2 className="w-6 h-6 text-white" />,
                title: 'Price Tracking',
                desc: 'Monitor multiple stocks and get updates on price movements and percentage changes.',
              },
              {
                icon: <Lock className="w-6 h-6 text-white" />,
                title: 'Secure & Private',
                desc: 'Your data is encrypted and protected with enterprise-grade security.',
              },
              {
                icon: <Sparkles className="w-6 h-6 text-white" />,
                title: 'Always Learning',
                desc: 'Our AI continuously improves to provide more accurate and helpful responses.',
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-neutral-900 border border-neutral-800 rounded-2xl p-8 hover:border-neutral-700 transition-all group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
                >
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                <p className="text-neutral-400 leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            Simple as 1, 2, 3
          </h2>
          <p className="text-lg text-neutral-400 mb-16">
            Get started in minutes, no experience needed
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {['Sign Up', 'Ask Questions', 'Get Insights'].map((step, i) => (
              <div key={i}>
                <div
                  className="inline-flex items-center justify-center w-16 h-16 rounded-2xl mb-6 text-2xl font-bold"
                  style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
                >
                  {i + 1}
                </div>
                <h3 className="text-xl font-semibold mb-3">{step}</h3>
                <p className="text-neutral-400">
                  {i === 0
                    ? 'Create your free account in seconds'
                    : i === 1
                    ? 'Chat naturally about any stock or market topic'
                    : 'Receive instant, actionable market intelligence'}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <div
            className="rounded-3xl p-12 text-center relative overflow-hidden"
            style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
          >
            <h2 className="text-3xl md:text-5xl font-bold mb-4">
              Ready to Get Started?
            </h2>
            <p className="text-lg text-white/90 mb-8 max-w-2xl mx-auto">
              Join thousands of users already getting smarter market insights
              through simple conversations.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="px-6 py-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl text-white placeholder-white/60 focus:outline-none focus:border-white/40 transition-colors w-full sm:w-80"
              />
              <button className="px-8 py-4 bg-white text-black rounded-xl font-medium hover:bg-neutral-200 transition-all w-full sm:w-auto flex items-center justify-center gap-2 group">
                Start Free
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </button>
            </div>

            <p className="text-sm text-white/70 mt-4">
              No credit card required • Free forever
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-6 lg:px-8 border-t border-neutral-800">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center"
              style={{ backgroundColor: 'oklch(0.76 0.12 187.7)' }}
            >
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-semibold">Stockiai</span>
          </div>

          <div className="flex gap-8 text-sm text-neutral-400">
            <button className="hover:text-white transition-colors">
              Privacy
            </button>
            <button className="hover:text-white transition-colors">
              Terms
            </button>
            <button className="hover:text-white transition-colors">
              Contact
            </button>
          </div>

          <div className="text-sm text-neutral-500">
            © 2025 Stockiai. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  )
}

export default RouteComponent
