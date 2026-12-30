import { Briefcase, Quote } from "lucide-react";
import type { Experience, Testimonial } from "@prisma/client";
import { parseTechStack } from "@/lib/format";
import { Badge } from "@/components/ui/Badge";

interface TimelineTestimonialsProps {
  experiences: Experience[];
  testimonials: Testimonial[];
}

export function TimelineTestimonials({
  experiences,
  testimonials,
}: TimelineTestimonialsProps) {
  return (
    <section id="experience" className="py-20 sm:py-28 border-b border-white/10 bg-[#0B0B0E]">
      <div className="mx-auto max-w-[1380px] px-3 sm:px-5">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10">
          {/* Reverse-Chronological Career Timeline */}
          <div className="lg:col-span-7">
            <Badge variant="indigo" className="mb-3">
              مسیر حرفه‌ای و سوابق
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-10">
              سوابق اجرایی و مهندسی موبایل
            </h2>

            <ol className="relative border-r border-white/10 space-y-8 pr-6 sm:pr-8">
              {experiences.map((exp, index) => {
                const stack = parseTechStack(exp.techStack);
                return (
                  <li key={exp.id} className="relative">
                    <span
                      className={`absolute -right-[31px] sm:-right-[39px] top-1.5 h-3.5 w-3.5 rounded-full border-2 border-[#0B0B0E] ${
                        index === 0
                          ? "bg-indigo-400 shadow-[0_0_16px_rgba(129,140,248,0.8)]"
                          : "bg-zinc-600"
                      }`}
                    />
                    <div className="rounded-2xl bg-[#111114] border border-white/10 p-5 sm:p-6 hover:border-white/20 transition-colors">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                        <span className="text-xs font-semibold text-cyan-300 bg-cyan-500/10 border border-cyan-500/20 px-2.5 py-0.5 rounded-full">
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5 text-xs text-zinc-400">
                          <Briefcase className="h-3.5 w-3.5" />
                          {exp.company}
                        </span>
                      </div>

                      <h3 className="text-base sm:text-lg font-bold text-white mb-2">
                        {exp.role}
                      </h3>
                      <p className="text-sm text-zinc-400 leading-7 mb-4">{exp.description}</p>

                      {stack.length > 0 && (
                        <div className="flex flex-wrap gap-1.5" dir="ltr">
                          {stack.map((tech) => (
                            <span
                              key={tech}
                              className="text-[11px] font-mono text-zinc-300 bg-white/[0.04] border border-white/10 px-2 py-0.5 rounded"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Client Testimonials */}
          <div className="lg:col-span-5">
            <Badge variant="emerald" className="mb-3">
              اعتماد کارفرمایان
            </Badge>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-10">
              دیدگاه مدیران محصول و کارفرماها
            </h2>

            <div className="space-y-5">
              {testimonials.map((item) => (
                <figure
                  key={item.id}
                  className="rounded-2xl bg-[#111114] border border-white/10 p-6 flex flex-col justify-between gap-5"
                >
                  <div>
                    <Quote className="h-7 w-7 text-indigo-400/50 mb-3" />
                    <blockquote className="text-sm sm:text-[15px] text-zinc-200 leading-8">
                      «{item.quote}»
                    </blockquote>
                  </div>

                  <figcaption className="flex items-center gap-3 pt-4 border-t border-white/10">
                    {item.avatarUrl ? (
                      <img
                        src={item.avatarUrl}
                        alt={item.authorName}
                        className="h-10 w-10 rounded-full object-cover border border-white/15"
                      />
                    ) : (
                      <div className="h-10 w-10 rounded-full bg-indigo-500/15 border border-indigo-400/30 flex items-center justify-center text-sm font-bold text-indigo-300">
                        {item.authorName.slice(0, 1)}
                      </div>
                    )}
                    <div>
                      <div className="text-sm font-bold text-white">{item.authorName}</div>
                      <div className="text-xs text-zinc-400">{item.authorRole}</div>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
