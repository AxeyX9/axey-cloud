import React, { useState } from "react";
import { ArrowRight, ArrowUpRight, Globe, Shield, Zap, Layers, Server, Lock, Network, Eye, FileText, Box, Code, ShieldCheck } from "lucide-react";
import { featureCards, additionalLinks, trafficPolicyTabs, infraFeatures, tunnelFeatures, devExperienceCards } from "../data/mockData";

const iconMap = {
  "Share localhost": <Globe size={24} />,
  "API Gateway": <Shield size={24} />,
  "AI Gateway": <Zap size={24} />,
  "Device Gateway": <Server size={24} />,
  "Site-to-Site Connectivity": <Network size={24} />,
};

const infraIcons = {
  "Load Balancing": <Layers size={20} />,
  "Global Network": <Globe size={20} />,
  "DDoS Protection": <Shield size={20} />,
  "Any Protocol": <Zap size={20} />,
};

const devIcons = {
  "Traffic Inspector": <Eye size={20} />,
  "Log Export": <FileText size={20} />,
  "Kubernetes Operator": <Box size={20} />,
  "APIs & Integrations": <Code size={20} />,
  "Compliance & Security": <ShieldCheck size={20} />,
};

const tunnelIcons = {
  "Environment Agnostic": <Globe size={20} />,
  "Zero Open Ports": <Lock size={20} />,
  "Least Privileged Access": <Shield size={20} />,
};

const FeaturesSection = () => {
  const [activeTab, setActiveTab] = useState(0);

  return (
    <>
      {/* From localhost to live in prod */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl lg:text-6xl text-white font-light mb-6" style={{ fontFamily: "'Inter', sans-serif" }}>
              From <span className="px-2 py-0.5 border border-white/20 rounded text-white" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>localhost</span> to live in prod.
            </h2>
            <p className="text-lg text-gray-400 max-w-[600px] mx-auto">
              Instead of a hodgepodge of nginx, NLBs, VPNs, model routers, and Cloudflare, solve every networking problem with one gateway.
            </p>
          </div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
            {featureCards.map((card, i) => (
              <a
                key={i}
                href="#"
                className="group relative border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all hover:bg-[#111113] cursor-pointer"
              >
                {card.isNew && (
                  <span className="absolute top-4 right-4 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider bg-purple-500/20 text-purple-400 rounded">New</span>
                )}
                <div className="mb-4 text-gray-500 group-hover:text-white transition-colors" style={{ color: card.color }}>
                  {iconMap[card.title]}
                </div>
                <h3 className="text-white text-lg font-medium mb-2">{card.title}</h3>
                <p className="text-gray-500 text-sm">{card.description}</p>
              </a>
            ))}
          </div>

          {/* You may also need to... */}
          <div className="border border-white/10 rounded-xl p-8 bg-[#0f0f11]">
            <h4 className="text-white text-lg mb-4">You may also need to…</h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {additionalLinks.map((link, i) => (
                <a key={i} href="#" className="flex items-start gap-2 text-sm text-gray-400 hover:text-white transition-colors group">
                  <ArrowUpRight size={14} className="mt-0.5 flex-shrink-0 text-gray-600 group-hover:text-white transition-colors" />
                  {link}
                </a>
              ))}
            </div>
            <a href="#" className="inline-flex items-center gap-2 mt-6 text-[13px] text-gray-400 uppercase tracking-[0.2em] hover:text-white transition-colors" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
              More problems we solve <ArrowRight size={14} />
            </a>
          </div>
        </div>
      </section>

      {/* How does it work */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-6">
            <h2 className="text-4xl md:text-5xl text-white font-light mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              Okay, but how does it work?
            </h2>
            <p className="text-lg text-gray-400">
              Connect anything with <span className="text-white">Endpoints</span>, <span className="text-white">Traffic Policy</span>, and <span className="text-white">Secure Tunnels</span>.
            </p>
          </div>
        </div>
      </section>

      {/* Endpoints & Traffic Policy */}
      <section className="py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-4">
            <span className="text-sm text-gray-500 uppercase tracking-[0.15em]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Endpoints & Traffic Policy</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light mb-6 max-w-[700px]" style={{ fontFamily: "'Inter', sans-serif" }}>
            Route, transform, and authenticate your traffic.
          </h2>
          <p className="text-gray-400 text-lg max-w-[700px] mb-16">
            No more cryptic nginx configs or Lua plugins. Everything is a URL with traffic rules you attach. Compose them together and offload processing to Axey's cloud gateway.
          </p>

          {/* Traffic Policy Tabs */}
          <div className="border border-white/10 rounded-xl bg-[#0f0f11] overflow-hidden mb-12">
            <div className="border-b border-white/10">
              <h4 className="px-6 pt-6 pb-3 text-white text-sm">Take action at any phase in the request lifecycle.</h4>
              <p className="px-6 pb-4 text-gray-500 text-sm">Traffic Policy is an expressive CEL-based rules system.</p>
              <div className="flex flex-wrap gap-1 px-6 pb-4">
                {trafficPolicyTabs.map((tab, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveTab(i)}
                    className={`px-3 py-1.5 text-xs rounded-md transition-colors ${
                      activeTab === i
                        ? "bg-white/10 text-white"
                        : "text-gray-500 hover:text-gray-300 hover:bg-white/5"
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="p-6 overflow-x-auto">
              <pre className="text-sm text-gray-300 leading-relaxed" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                <code>{trafficPolicyTabs[activeTab].code}</code>
              </pre>
            </div>
          </div>

          {/* More actions link */}
          <a href="#" className="inline-flex items-center gap-2 border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all mb-16 w-full">
            <div>
              <p className="text-white text-sm font-medium mb-1">Even more ways to control and transform your traffic</p>
              <div className="flex flex-wrap gap-2">
                {["Mutual TLS", "OAuth + OIDC", "Basic Auth", "URL rewrite", "Modify headers", "Custom response", "IP restrictions", "Webhook verification"].map((tag, i) => (
                  <span key={i} className="text-xs text-gray-500">{tag}</span>
                ))}
              </div>
            </div>
            <ArrowRight size={16} className="text-gray-500 flex-shrink-0 ml-auto" />
          </a>

          {/* Infrastructure Features */}
          <div className="mb-12">
            <h3 className="text-2xl text-white mb-3" style={{ fontFamily: "'Inter', sans-serif" }}>Stop cobbling your infrastructure together.</h3>
            <p className="text-gray-400 mb-8">Security, performance, and resiliency built in by default.</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {infraFeatures.map((feat, i) => (
                <div key={i} className="border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all">
                  <div className="flex items-center gap-2 mb-3 text-gray-400">
                    {infraIcons[feat.title]}
                    <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{feat.title}</span>
                  </div>
                  <h4 className="text-white text-lg font-medium mb-2">{feat.subtitle}</h4>
                  <p className="text-gray-500 text-sm leading-relaxed">{feat.description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="flex gap-4 mb-4">
            <a href="#" className="text-[13px] text-gray-400 uppercase tracking-[0.15em] hover:text-white transition-colors" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>More about endpoints <ArrowRight size={12} className="inline ml-1" /></a>
            <a href="#" className="text-[13px] text-gray-400 uppercase tracking-[0.15em] hover:text-white transition-colors" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>More about Traffic Policy <ArrowRight size={12} className="inline ml-1" /></a>
          </div>
        </div>
      </section>

      {/* Secure Tunnels */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-4">
            <span className="text-sm text-gray-500 uppercase tracking-[0.15em]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Secure Tunnels</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light mb-6 max-w-[800px]" style={{ fontFamily: "'Inter', sans-serif" }}>
            Connect to services anywhere, no firewall changes required.
          </h2>
          <p className="text-gray-400 text-lg max-w-[700px] mb-16">
            Install a lightweight agent to deliver traffic to any service through a secure tunnel.
          </p>

          {/* Tunnel diagram placeholder */}
          <div className="border border-white/10 rounded-xl p-8 bg-[#0f0f11] mb-12">
            <div className="flex items-center justify-center gap-4 py-8">
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-2 mx-auto">
                  <Globe size={24} className="text-emerald-400" />
                </div>
                <span className="text-xs text-gray-500">Internet</span>
              </div>
              <div className="flex-1 max-w-[200px] h-px bg-gradient-to-r from-emerald-400/50 to-blue-400/50 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-[#0f0f11] text-xs text-gray-500 border border-white/10 rounded">TLS</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-2 mx-auto">
                  <Shield size={24} className="text-blue-400" />
                </div>
                <span className="text-xs text-gray-500">Axey Cloud</span>
              </div>
              <div className="flex-1 max-w-[200px] h-px bg-gradient-to-r from-blue-400/50 to-purple-400/50 relative">
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-[#0f0f11] text-xs text-gray-500 border border-white/10 rounded">Tunnel</div>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center mb-2 mx-auto">
                  <Server size={24} className="text-purple-400" />
                </div>
                <span className="text-xs text-gray-500">Your Service</span>
              </div>
            </div>
          </div>

          {/* Tunnel features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-12">
            {tunnelFeatures.map((feat, i) => (
              <div key={i} className="border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all">
                <div className="mb-3 text-gray-400">{tunnelIcons[feat.title]}</div>
                <h4 className="text-white font-medium mb-1">{feat.subtitle}</h4>
                <p className="text-gray-500 text-sm leading-relaxed">{feat.description}</p>
              </div>
            ))}
          </div>

          {/* SDK Card */}
          <div className="border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all">
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <Code size={18} />
              <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Native SDKs</span>
            </div>
            <h4 className="text-white text-lg mb-2" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>import "axey"</h4>
            <p className="text-gray-500 text-sm">Don't want to package and babysit an agent sidecar? Embed secure tunnels directly into your code with a native agent SDK.</p>
          </div>

          <div className="mt-6">
            <a href="#" className="text-[13px] text-gray-400 uppercase tracking-[0.15em] hover:text-white transition-colors" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>More about secure tunnels <ArrowRight size={12} className="inline ml-1" /></a>
          </div>
        </div>
      </section>

      {/* Developer Experience */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="mb-4">
            <span className="text-sm text-gray-500 uppercase tracking-[0.15em]" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>Sweatin' the small stuff</span>
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light mb-16" style={{ fontFamily: "'Inter', sans-serif" }}>
            Developer experience matters.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {devExperienceCards.map((card, i) => (
              <div key={i} className={`border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all ${i >= 3 ? 'lg:col-span-1' : ''}`}>
                <div className="flex items-center gap-2 mb-3 text-gray-400">
                  {devIcons[card.title]}
                  <span className="text-xs uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{card.title}</span>
                </div>
                <h4 className="text-white text-lg font-medium mb-2">{card.subtitle}</h4>
                {card.description && <p className="text-gray-500 text-sm leading-relaxed">{card.description}</p>}
                {card.tags && (
                  <div className="flex flex-wrap gap-2 mt-3">
                    {card.tags.map((tag, j) => (
                      <span key={j} className="px-2 py-1 text-xs text-gray-500 bg-white/5 rounded border border-white/5">{tag}</span>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
};

export default FeaturesSection;
