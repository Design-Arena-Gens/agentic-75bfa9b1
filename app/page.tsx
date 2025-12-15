'use client'

import { useState, useEffect } from 'react'

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    setIsVisible(true)
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <main className="min-h-screen bg-void overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20">
        {/* Animated Background Grid */}
        <div className="absolute inset-0 overflow-hidden opacity-20">
          <div className="absolute inset-0" style={{
            backgroundImage: 'linear-gradient(rgba(74, 242, 234, 0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(74, 242, 234, 0.1) 1px, transparent 1px)',
            backgroundSize: '50px 50px',
            transform: `translateY(${scrollY * 0.5}px)`
          }} />
        </div>

        {/* Floating Orbs */}
        <div className="absolute top-20 right-20 w-64 h-64 bg-prism-cyan rounded-full blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-20 left-20 w-80 h-80 bg-prism-pink rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }} />

        <div className={`relative z-10 max-w-6xl mx-auto text-center transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          {/* Badge */}
          <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-8">
            <div className="w-2 h-2 bg-prism-cyan rounded-full animate-pulse glow-cyan" />
            <span className="text-sm text-zinc-400 tracking-wide">AI-POWERED PHOTO INTELLIGENCE</span>
          </div>

          {/* Main Heading */}
          <h1 className="text-7xl md:text-8xl lg:text-9xl font-bold tracking-tighter mb-6">
            <span className="bg-gradient-to-r from-white via-prism-yellow to-white bg-clip-text text-transparent">
              PRISM
            </span>
          </h1>

          <p className="text-xl md:text-2xl lg:text-3xl text-zinc-400 mb-4 max-w-3xl mx-auto leading-relaxed">
            Intelligent photo sharing that{' '}
            <span className="text-prism-yellow">adapts</span> to you
          </p>

          <p className="text-base md:text-lg text-zinc-500 mb-12 max-w-2xl mx-auto">
            Face recognition. Smart organization. Zero effort. <br className="hidden md:block" />
            The future of photo sharing is here.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button className="w-full sm:w-auto bg-prism-yellow text-void px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform glow-yellow hover:glow-yellow">
              Get Started Free
            </button>
            <button className="w-full sm:w-auto glass px-8 py-4 rounded-full font-semibold text-lg hover:scale-105 transition-transform border border-white/10">
              Watch Demo
            </button>
          </div>

          {/* Stats */}
          <div className="mt-20 grid grid-cols-3 gap-8 max-w-3xl mx-auto">
            <div>
              <div className="text-4xl font-bold text-prism-cyan mb-2">1M+</div>
              <div className="text-sm text-zinc-500">Photos Organized</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-prism-yellow mb-2">99.9%</div>
              <div className="text-sm text-zinc-500">Face Accuracy</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-prism-pink mb-2">500K+</div>
              <div className="text-sm text-zinc-500">Active Users</div>
            </div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2">
          <div className="w-6 h-10 border-2 border-white/20 rounded-full flex items-start justify-center p-2">
            <div className="w-1 h-3 bg-prism-cyan rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Intelligence Built In
            </h2>
            <p className="text-xl text-zinc-400 max-w-2xl mx-auto">
              Advanced AI technology that works invisibly in the background
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform cursor-pointer group">
              <div className="w-12 h-12 bg-prism-pink/20 rounded-full flex items-center justify-center mb-6 glow-pink group-hover:glow-pink">
                <svg className="w-6 h-6 text-prism-pink" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Face Recognition</h3>
              <p className="text-zinc-400 leading-relaxed">
                Automatically identify and tag people in your photos with industry-leading accuracy
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform cursor-pointer group">
              <div className="w-12 h-12 bg-prism-cyan/20 rounded-full flex items-center justify-center mb-6 glow-cyan group-hover:glow-cyan">
                <svg className="w-6 h-6 text-prism-cyan" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2zM9 9h6v6H9V9z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Smart Albums</h3>
              <p className="text-zinc-400 leading-relaxed">
                AI-generated albums based on events, locations, and the people you care about
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass p-8 rounded-2xl hover:scale-105 transition-transform cursor-pointer group">
              <div className="w-12 h-12 bg-prism-yellow/20 rounded-full flex items-center justify-center mb-6 glow-yellow group-hover:glow-yellow">
                <svg className="w-6 h-6 text-prism-yellow" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-4">Privacy First</h3>
              <p className="text-zinc-400 leading-relaxed">
                End-to-end encryption with biometric authentication. Your photos stay yours
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI Processing Visual */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="glass p-12 rounded-2xl relative">
            <div className="absolute inset-0 bg-gradient-to-r from-prism-cyan/5 via-prism-pink/5 to-prism-yellow/5 rounded-2xl" />

            <div className="relative z-10 grid md:grid-cols-2 gap-12 items-center">
              <div>
                <div className="inline-flex items-center gap-2 glass px-4 py-2 rounded-full mb-6">
                  <div className="w-2 h-2 bg-prism-cyan rounded-full animate-pulse" />
                  <span className="text-sm text-zinc-400">PROCESSING ENGINE</span>
                </div>

                <h2 className="text-4xl md:text-5xl font-bold tracking-tighter mb-6">
                  Neural Processing at Scale
                </h2>
                <p className="text-xl text-zinc-400 mb-8 leading-relaxed">
                  Our proprietary AI engine analyzes thousands of photos in seconds, learning from your preferences and organizing your library automatically.
                </p>

                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-prism-cyan/20 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-prism-cyan rounded-full" />
                    </div>
                    <span className="text-zinc-300">Real-time face detection</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-prism-pink/20 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-prism-pink rounded-full" />
                    </div>
                    <span className="text-zinc-300">Scene understanding</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-prism-yellow/20 rounded-full flex items-center justify-center">
                      <div className="w-3 h-3 bg-prism-yellow rounded-full" />
                    </div>
                    <span className="text-zinc-300">Sentiment analysis</span>
                  </div>
                </div>
              </div>

              <div className="relative h-80">
                {/* Simulated Processing Visualization */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-64 h-64">
                    <div className="absolute inset-0 border-2 border-prism-cyan/30 rounded-full animate-ping" />
                    <div className="absolute inset-4 border-2 border-prism-pink/30 rounded-full animate-ping" style={{ animationDelay: '0.5s' }} />
                    <div className="absolute inset-8 border-2 border-prism-yellow/30 rounded-full animate-ping" style={{ animationDelay: '1s' }} />
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-prism-cyan via-prism-pink to-prism-yellow rounded-2xl animate-pulse" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Social Proof */}
      <section className="relative py-32 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
              Trusted by Creators
            </h2>
            <p className="text-xl text-zinc-400">
              Join thousands who've upgraded their photo experience
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="glass p-8 rounded-2xl">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-gradient-to-br from-prism-cyan to-prism-pink rounded-full" />
                  <div>
                    <div className="font-semibold">Creative User</div>
                    <div className="text-sm text-zinc-500">@creator{i}</div>
                  </div>
                </div>
                <p className="text-zinc-400 leading-relaxed">
                  "Prism transformed how I organize my photography. The AI is incredibly accurate and saves me hours every week."
                </p>
                <div className="mt-4 flex gap-1">
                  {[...Array(5)].map((_, j) => (
                    <svg key={j} className="w-5 h-5 text-prism-yellow" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4">
        <div className="max-w-4xl mx-auto text-center">
          <div className="glass p-16 rounded-2xl relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-br from-prism-cyan/10 via-prism-pink/10 to-prism-yellow/10" />

            <div className="relative z-10">
              <h2 className="text-5xl md:text-6xl font-bold tracking-tighter mb-6">
                Ready to Transform <br />
                <span className="text-prism-yellow">Your Photos?</span>
              </h2>
              <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
                Join Prism today and experience the future of intelligent photo sharing
              </p>

              <button className="bg-prism-yellow text-void px-10 py-5 rounded-full font-bold text-xl hover:scale-105 transition-transform glow-yellow">
                Start Free Trial
              </button>

              <p className="text-sm text-zinc-500 mt-6">
                No credit card required • 14-day free trial • Cancel anytime
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative py-16 px-4 border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-8 mb-12">
            <div>
              <div className="text-2xl font-bold mb-4 bg-gradient-to-r from-prism-yellow to-prism-cyan bg-clip-text text-transparent">
                PRISM
              </div>
              <p className="text-zinc-500 text-sm">
                Intelligent photo sharing for the modern age
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Features</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Pricing</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Security</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Roadmap</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-prism-yellow transition-colors">About</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Blog</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Careers</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Contact</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Legal</h3>
              <ul className="space-y-2 text-sm text-zinc-400">
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Privacy</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Terms</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Cookies</a></li>
                <li><a href="#" className="hover:text-prism-yellow transition-colors">Licenses</a></li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-zinc-500">
              © 2024 Prism. All rights reserved.
            </p>
            <div className="flex gap-6">
              <a href="#" className="text-zinc-500 hover:text-prism-cyan transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-prism-pink transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>
              <a href="#" className="text-zinc-500 hover:text-prism-yellow transition-colors">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  )
}
