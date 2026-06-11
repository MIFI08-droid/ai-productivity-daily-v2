import React from 'react';

export default function Home() {
  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Navbar */}
      <nav className="border-b border-gray-800 bg-gray-950/80 backdrop-blur-md fixed w-full z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              ✨
            </div>
            <h1 className="text-2xl font-bold tracking-tight">AI Productivity Daily</h1>
          </div>
          <div className="flex gap-8 text-sm">
            <a href="#devotionals" className="hover:text-purple-400 transition-colors">Devotionals</a>
            <a href="#prompts" className="hover:text-purple-400 transition-colors">Prompts</a>
            <a href="#math" className="hover:text-purple-400 transition-colors">Math Tools</a>
            <a href="#gallery" className="hover:text-purple-400 transition-colors">Gallery</a>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-24 pb-20 px-6 bg-gradient-to-br from-gray-950 via-purple-950 to-gray-950">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 bg-white/10 text-white text-sm px-4 py-1.5 rounded-full mb-6">
            Tech Boy for Christ ✝️
          </div>
          <h2 className="text-6xl md:text-7xl font-bold tracking-tighter mb-6">
            Daily Fuel for Your Mind & Spirit
          </h2>
          <p className="text-xl text-gray-400 max-w-lg mx-auto">
            Devotionals • AI Prompts • Math Utilities • Creative Concepts
          </p>
          <div className="mt-10 flex gap-4 justify-center">
            <a href="#" className="bg-white text-black px-8 py-3 rounded-2xl font-medium hover:bg-gray-200 transition">Get Started</a>
            <a href="https://t.me/yourchannel" className="border border-white/30 px-8 py-3 rounded-2xl hover:bg-white/10 transition">Join Telegram</a>
          </div>
        </div>
      </section>

      {/* Sections placeholders */}
      <section id="devotionals" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">Daily Fountain Devotionals</h3>
          <div className="bg-gray-900 rounded-3xl p-8">
            <p className="text-gray-400 italic">"The Lord is good..." - Psalm 135</p>
            <p className="mt-6 text-lg">Sample devotional content goes here. Add more dynamically later.</p>
          </div>
        </div>
      </section>

      <section id="prompts" className="py-20 px-6 bg-gray-900">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">AI Prompt Library</h3>
          <p className="text-center text-gray-400">Cinematic prompts for TikTok, product viz, worship visuals & more coming soon.</p>
        </div>
      </section>

      <section id="math" className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h3 className="text-4xl font-bold mb-8 text-center">Math Utilities</h3>
          <div className="bg-gray-900 rounded-3xl p-8 text-center">
            <p>Trig Derivatives Calculator (sec²x, cos²x, etc.) - Interactive tool coming soon.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-gray-800 py-12 text-center text-gray-500 text-sm">
        Made with ❤️ in Lagos • For His Glory
      </footer>
    </div>
  );
}