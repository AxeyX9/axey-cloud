import React, { useState } from "react";
import { Copy, Check, ArrowRight, Apple, Monitor, Terminal, MoreHorizontal } from "lucide-react";
import { trustedLogos } from "../data/mockData";

const HeroSection = () => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText("docker pull axey/axey");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="relative pt-32 pb-16 overflow-hidden">
      {/* Radial glow background */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[900px] h-[600px] rounded-full opacity-20" style={{
          background: "radial-gradient(ellipse at center, rgba(120,80,200,0.3) 0%, rgba(60,160,120,0.15) 40%, transparent 70%)"
        }} />
      </div>

      <div className="relative max-w-[900px] mx-auto px-6 text-center">
        {/* Announcement badge */}
        <div className="inline-flex items-center gap-2 mb-8 px-4 py-1.5 rounded-full border border-white/10 bg-white/5 text-sm text-gray-300 hover:border-white/20 transition-colors cursor-pointer">
          <span className="px-2 py-0.5 rounded text-[11px] font-bold uppercase tracking-wider bg-emerald-500/20 text-emerald-400">New</span>
          <span>Introducing AI Gateway</span>
          <ArrowRight size={14} />
        </div>

        {/* Main heading */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-light leading-[0.95] tracking-tight mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
          <span className="text-white">All your traffic.</span>
          <br />
          <span className="bg-gradient-to-r from-emerald-400 via-yellow-300 via-pink-400 to-purple-400 bg-clip-text text-transparent italic">
            One gateway.
          </span>
        </h1>

        {/* Subtitle */}
        <p className="text-lg md:text-xl text-gray-400 max-w-[600px] mx-auto mb-10 leading-relaxed">
          Axey is an all-in-one cloud networking platform that secures, transforms, and routes your traffic to services running anywhere.
        </p>

        {/* CTA Buttons */}
        <div className="flex items-center justify-center gap-4 mb-20">
          <a
            href="#"
            className="px-6 py-3 text-[13px] text-white uppercase tracking-[0.2em] border border-white/25 rounded hover:bg-white/5 transition-all"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Start Building
          </a>
          <a
            href="#"
            className="px-6 py-3 text-[13px] text-gray-400 uppercase tracking-[0.2em] border border-white/10 rounded hover:border-white/20 hover:text-white transition-all"
            style={{ fontFamily: "'IBM Plex Mono', monospace" }}
          >
            Read the Docs
          </a>
        </div>

        {/* Trusted by section */}
        <p className="text-sm text-gray-500 uppercase tracking-[0.2em] mb-8" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
          Trusted by teams across the globe
        </p>
      </div>

      {/* Logo Carousel */}
      <div className="relative overflow-hidden mb-20">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#0a0a0b] to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#0a0a0b] to-transparent z-10" />
        <div className="flex animate-scroll-left">
          {[...trustedLogos, ...trustedLogos, ...trustedLogos].map((logo, i) => (
            <div
              key={i}
              className="flex-shrink-0 px-8 py-3 text-gray-600 text-sm font-medium tracking-wide"
              style={{ fontFamily: "'Inter', sans-serif" }}
            >
              {logo}
            </div>
          ))}
        </div>
      </div>

      {/* Try Axey Box */}
      <div className="max-w-[700px] mx-auto px-6">
        <div className="relative border border-white/10 rounded-xl bg-[#0f0f11] p-10 text-center">
          {/* Decorative lines */}
          <div className="absolute -left-px top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />
          <div className="absolute -right-px top-8 bottom-8 w-px bg-gradient-to-b from-transparent via-white/20 to-transparent" />

          <h3 className="text-2xl md:text-3xl text-white mb-1 leading-tight" style={{ fontFamily: "'Inter', sans-serif" }}>
            Try Axey by sharing a local app.
          </h3>
          <p className="text-2xl md:text-3xl text-white italic mb-8" style={{ fontFamily: "'Inter', sans-serif" }}>
            Right now.
          </p>

          {/* Platform icons */}
          <div className="flex items-center justify-center gap-4 mb-6">
            <button className="p-2 text-gray-500 hover:text-white transition-colors"><Apple size={20} /></button>
            <button className="p-2 text-gray-500 hover:text-white transition-colors"><Monitor size={20} /></button>
            <button className="p-2 text-white bg-white/10 rounded-full transition-colors"><Terminal size={20} /></button>
            <button className="p-2 text-gray-500 hover:text-white transition-colors"><MoreHorizontal size={20} /></button>
          </div>

          {/* Command */}
          <div className="inline-flex items-center gap-3 bg-[#1a1a1c] border border-white/10 rounded-lg px-5 py-3 mb-6">
            <code className="text-sm text-gray-300" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
              <span className="text-gray-600">$ </span>docker pull axey/axey
            </code>
            <button onClick={handleCopy} className="text-gray-500 hover:text-white transition-colors">
              {copied ? <Check size={16} className="text-emerald-400" /> : <Copy size={16} />}
            </button>
          </div>

          <div className="block">
            <a
              href="#"
              className="inline-flex items-center gap-2 text-[13px] text-gray-400 uppercase tracking-[0.2em] hover:text-white transition-colors"
              style={{ fontFamily: "'IBM Plex Mono', monospace" }}
            >
              Download and setup instructions <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
