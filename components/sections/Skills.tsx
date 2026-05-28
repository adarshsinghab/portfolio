"use client";

import { motion } from "framer-motion";
import { SKILL_CATEGORIES } from "@/lib/constants";
import GlassCard from "../ui/GlassCard";

export default function Skills() {
  return (
    <section className="relative min-h-screen py-32 px-6 lg:px-20 z-10" id="skills">
      <div className="max-w-[1600px] mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-20"
        >
          <p className="uppercase tracking-[0.4em] text-white/40 mb-4 text-sm font-semibold">Expertise</p>
          <h2 className="text-5xl md:text-7xl font-bold tracking-tighter">
            WHAT I DO
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {SKILL_CATEGORIES.map((category, index) => (
            <GlassCard key={category.title} delay={index * 0.15} className="p-8">
              <h3 className="text-2xl font-bold mb-8 text-white">{category.title}</h3>
              <div className="space-y-6">
                {category.skills.map((skill, sIdx) => (
                  <div key={skill.name} className="group cursor-default">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white/80 font-medium group-hover:text-white transition-colors">
                        {skill.name}
                      </span>
                      <span className="text-white/40 text-sm group-hover:text-white/80 transition-colors">
                        {skill.level}%
                      </span>
                    </div>
                    <div className="h-1 w-full bg-white/10 rounded-full overflow-hidden relative">
                      <motion.div
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.2, delay: index * 0.1 + sIdx * 0.1, ease: "easeOut" }}
                        className="absolute left-0 top-0 h-full bg-white rounded-full origin-left"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </GlassCard>
          ))}
        </div>
      </div>
    </section>
  );
}
