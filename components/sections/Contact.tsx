"use client";

import { motion } from "framer-motion";
import { useState } from "react";
import GlassCard from "../ui/GlassCard";

const PROJECT_TYPES = ["UI/UX Design", "3D Web Development", "Brand Identity", "Full Stack App"];
const BUDGETS = ["$3k - $5k", "$5k - $10k", "$10k - $25k", "$25k+"];

export default function Contact() {
  const [selectedType, setSelectedType] = useState(PROJECT_TYPES[0]);
  const [selectedBudget, setSelectedBudget] = useState(BUDGETS[1]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitted(true);
    }, 2000);
  };

  return (
    <section className="relative min-h-screen py-32 px-6 lg:px-20 z-10" id="contact">
      <div className="max-w-[1200px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <p className="uppercase tracking-[0.4em] text-white/40 mb-4 text-sm font-semibold">Start a Project</p>
          <h2 className="text-5xl md:text-8xl font-bold tracking-tighter">
            LET'S TALK
          </h2>
        </motion.div>

        <GlassCard className="p-8 md:p-16 max-w-4xl mx-auto">
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 bg-white/10 rounded-full flex items-center justify-center mx-auto mb-8">
                <svg className="w-10 h-10 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-4xl font-bold text-white mb-4">Request Sent</h3>
              <p className="text-white/60 text-lg">I'll get back to you within 24 hours.</p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                <div className="space-y-4">
                  <label className="block text-white/60 text-sm uppercase tracking-widest font-semibold">01. What's your name?</label>
                  <input required type="text" placeholder="John Doe *" className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors" />
                </div>
                <div className="space-y-4">
                  <label className="block text-white/60 text-sm uppercase tracking-widest font-semibold">02. What's your email?</label>
                  <input required type="email" placeholder="john@example.com *" className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors" />
                </div>
              </div>

              <div className="space-y-6">
                <label className="block text-white/60 text-sm uppercase tracking-widest font-semibold">03. What are you looking for?</label>
                <div className="flex flex-wrap gap-4">
                  {PROJECT_TYPES.map(type => (
                    <button
                      key={type}
                      type="button"
                      onClick={() => setSelectedType(type)}
                      className={`px-6 py-3 rounded-full text-sm transition-all duration-300 border ${selectedType === type ? 'bg-white text-black border-white' : 'bg-transparent text-white/60 border-white/20 hover:border-white/50'}`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-6">
                <label className="block text-white/60 text-sm uppercase tracking-widest font-semibold">04. Estimated Budget</label>
                <div className="flex flex-wrap gap-4">
                  {BUDGETS.map(budget => (
                    <button
                      key={budget}
                      type="button"
                      onClick={() => setSelectedBudget(budget)}
                      className={`px-6 py-3 rounded-full text-sm transition-all duration-300 border ${selectedBudget === budget ? 'bg-white text-black border-white' : 'bg-transparent text-white/60 border-white/20 hover:border-white/50'}`}
                    >
                      {budget}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <label className="block text-white/60 text-sm uppercase tracking-widest font-semibold">05. Project Details</label>
                <textarea required placeholder="Tell me about your project... *" className="w-full bg-transparent border-b border-white/20 pb-4 text-2xl text-white placeholder-white/20 focus:outline-none focus:border-white transition-colors min-h-[100px] resize-none" />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full md:w-auto px-12 py-6 bg-white text-black rounded-full font-bold text-lg hover:bg-white/90 transition-colors disabled:opacity-50 flex items-center justify-center"
              >
                {isSubmitting ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                    className="w-6 h-6 border-2 border-black border-t-transparent rounded-full"
                  />
                ) : (
                  "SEND INQUIRY"
                )}
              </button>
            </form>
          )}
        </GlassCard>
      </div>
    </section>
  );
}
