import React from "react";
import { ArrowRight } from "lucide-react";
import { footerLinks } from "../data/mockData";

const Footer = () => {
  return (
    <>
      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-[800px] mx-auto text-center relative">
          {/* Decorative glow */}
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-[500px] h-[300px] rounded-full opacity-15" style={{
              background: "radial-gradient(ellipse at center, rgba(120,80,200,0.4) 0%, rgba(60,160,120,0.2) 40%, transparent 70%)"
            }} />
          </div>
          <div className="relative">
            <h2 className="text-2xl md:text-3xl text-white font-light mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              You read the whole page. What are you waiting for?
            </h2>
            <p className="text-gray-500 text-sm mb-8">No upfront costs. No contact sales. Pay only for what you use.</p>
            <div className="flex items-center justify-center gap-4">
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
                See Pricing <ArrowRight size={12} className="inline ml-1" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/5 py-16 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8">
            {/* Logo column */}
            <div className="col-span-2 md:col-span-4 lg:col-span-1 mb-4 lg:mb-0">
              <a href="/" className="text-white font-bold text-xl tracking-tight" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                axey
              </a>
              <p className="text-gray-600 text-sm mt-3 max-w-[250px]">
                All your traffic. One gateway.
              </p>
            </div>

            {/* Link columns */}
            {Object.entries(footerLinks).map(([category, links]) => (
              <div key={category}>
                <h4 className="text-white text-sm font-medium mb-4">{category}</h4>
                <ul className="space-y-2.5">
                  {links.map((link, i) => (
                    <li key={i}>
                      <a href="#" className="text-gray-500 text-sm hover:text-white transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="mt-16 pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-gray-600 text-sm">
              © {new Date().getFullYear()} Axey, Inc. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">Privacy</a>
              <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">Terms</a>
              <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">Security</a>
              <a href="#" className="text-gray-600 text-sm hover:text-white transition-colors">Status</a>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
};

export default Footer;
