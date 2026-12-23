
import { motion } from "motion/react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

function FinalCTA() {
  return (
    <section
      className="relative isolate overflow-hidden bg-[#172F3B] py-24 md:py-28"
    >
      {/* Gradient Background Accents */}
      <div className="pointer-events-none absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#8580E8]/25 blur-[120px]" />

      <div className="pointer-events-none absolute -bottom-40 -left-32 h-[400px] w-[400px] rounded-full bg-[#76A3AC]/15 blur-[120px]" />

      <div className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "65px 65px",
        }}
      />

      <div className="relative mx-auto max-w-[1100px] px-6 text-center md:px-10">

        {/* Content */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          {/* Eyebrow */}
          <div className="mb-7 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#9FC2C8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#B9D4D8] md:text-xs">
              Let's Make a Difference Together
            </p>

            <span className="h-px w-10 bg-[#9FC2C8]" />
          </div>

          {/* Heading */}
          <h2 className="mx-auto max-w-4xl font-serif text-4xl font-medium leading-[1.15] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-[66px]">
            Ready to Strengthen
            <br />
            Your Organization?
            <span className="mt-2 block text-[#B9B5FF]">
              Let's Start a Conversation.
            </span>
          </h2>

          {/* Description */}
          <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-white/70 md:text-lg">
            Whether you're building your HR foundation, navigating
            workplace challenges, or strengthening your leadership
            team, Siggers-Benton Consulting is ready to understand
            your needs and explore how we can help.
          </p>

          {/* CTA */}
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">

            <a
              href="#contact"
              className="group inline-flex w-full items-center justify-center gap-3 bg-[#76A3AC] px-9 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white shadow-lg shadow-black/10 transition-all duration-300 hover:-translate-y-1 hover:bg-[#8580E8] sm:w-auto"
            >
              Let's Talk About Your Needs

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="inline-flex w-full items-center justify-center gap-3 border border-white/30 px-9 py-4 text-xs font-semibold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-white hover:bg-white/10 sm:w-auto"
            >
              Explore Our Services
            </a>

          </div>

          {/* Supporting Statement */}
          <div className="mx-auto mt-14 flex max-w-xl items-center justify-center gap-3 border-t border-white/15 pt-7">
            <MessageCircle
              size={18}
              strokeWidth={1.5}
              className="shrink-0 text-[#9FC2C8]"
            />

            <p className="text-xs leading-6 text-white/55 md:text-sm">
              Start with a conversation about your organization's
              people, priorities, and HR needs.
            </p>
          </div>

        </motion.div>
      </div>
    </section>
  );
}

export default FinalCTA;
