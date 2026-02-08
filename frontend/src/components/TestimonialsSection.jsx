import React from "react";
import { testimonials, selfDogfoodCode } from "../data/mockData";
import { ArrowRight, Twitter, Quote } from "lucide-react";

const TestimonialsSection = () => {
  return (
    <>
      {/* Testimonials */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light text-center mb-16" style={{ fontFamily: "'Inter', sans-serif" }}>
            Join millions of developers routing billions of requests every day.
          </h2>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-4 space-y-4">
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="break-inside-avoid border border-white/10 rounded-xl p-6 bg-[#0f0f11] hover:border-white/20 transition-all"
              >
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-gray-700 to-gray-800 flex items-center justify-center text-white text-sm font-medium flex-shrink-0">
                    {t.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{t.name}</p>
                    {t.handle ? (
                      <p className="text-gray-500 text-xs">{t.handle}</p>
                    ) : (
                      <p className="text-gray-500 text-xs">{t.title}{t.company ? `, ${t.company}` : ""}</p>
                    )}
                  </div>
                  {t.isTwitter && <Twitter size={14} className="text-gray-600 ml-auto flex-shrink-0" />}
                  {!t.isTwitter && <Quote size={14} className="text-gray-600 ml-auto flex-shrink-0" />}
                </div>
                <p className={`text-gray-300 ${t.isTwitter ? 'text-sm' : 'text-sm'} leading-relaxed`}>
                  {t.text}
                </p>
                {!t.isTwitter && t.company && (
                  <div className="mt-4 pt-4 border-t border-white/5">
                    <span className="text-xs text-gray-600 uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>{t.company}</span>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <a href="#" className="text-[13px] text-gray-400 uppercase tracking-[0.2em] hover:text-white transition-colors" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
              See more love <ArrowRight size={12} className="inline ml-1" />
            </a>
          </div>
        </div>
      </section>

      {/* Self-dogfooding section */}
      <section className="py-24 px-6">
        <div className="max-w-[1200px] mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl lg:text-5xl text-white font-light mb-4" style={{ fontFamily: "'Inter', sans-serif" }}>
              You're using Axey right now.
            </h2>
            <p className="text-gray-400 text-lg max-w-[700px] mx-auto">
              Axey received your request on our global network, filtered it through our WAF, applied a rate limit, routed it to our services, and delivered this web page to your browser.
            </p>
          </div>

          <div className="border border-white/10 rounded-xl bg-[#0f0f11] overflow-hidden">
            <div className="px-6 py-4 border-b border-white/10 flex items-center gap-2">
              <span className="text-xs text-gray-500 uppercase tracking-widest" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>axey.com's Traffic Policy</span>
            </div>
            <div className="p-6 overflow-x-auto max-h-[400px] overflow-y-auto">
              <pre className="text-sm text-gray-400 leading-relaxed" style={{ fontFamily: "'IBM Plex Mono', monospace" }}>
                <code>{selfDogfoodCode}</code>
              </pre>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default TestimonialsSection;
