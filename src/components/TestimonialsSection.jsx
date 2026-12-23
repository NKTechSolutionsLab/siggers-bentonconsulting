
import { motion } from "motion/react";
import { Quote, ArrowUpRight } from "lucide-react";

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="relative isolate overflow-hidden bg-[#172F3B] py-24 md:py-32"
    >
      {/* Background Accents */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-[#8580E8]/20 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#76A3AC]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1100px] px-6 md:px-10">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#9FC2C8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9FC2C8] md:text-xs">
              What Our Clients Are Saying
            </p>

            <span className="h-px w-10 bg-[#9FC2C8]" />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-tight text-white sm:text-5xl lg:text-[54px]">
            Relationships That
            <span className="text-[#B9B5FF]">
              {" "}Make a Difference.
            </span>
          </h2>

          <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Meaningful partnerships are built on trust,
            collaboration, and a genuine commitment to people.
          </p>
        </motion.div>

        {/* Featured Testimonial */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          className="relative border border-white/15 bg-white/[0.04] px-7 py-12 text-center shadow-2xl shadow-black/10 backdrop-blur-sm md:px-16 md:py-16"
        >
          {/* Quote Icon */}
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full border border-[#9FC2C8]/30 bg-[#76A3AC]/10">
            <Quote
              size={30}
              strokeWidth={1.4}
              className="text-[#9FC2C8]"
            />
          </div>

          {/* Testimonial */}
          <blockquote className="mx-auto mt-9 max-w-3xl">
            <p className="font-serif text-2xl font-medium leading-[1.5] text-white md:text-3xl lg:text-[36px]">
              “She has been such a gift. Last week she came for lunch to introduce herself to the staff and she was so well received.”
            </p>
          </blockquote>

          {/* Decorative Divider */}
          <div className="mx-auto mt-9 h-px w-16 bg-gradient-to-r from-transparent via-[#8580E8] to-transparent" />

          {/* Attribution */}
          <div className="mt-7">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#B9D4D8]">
              The Wiley Group
            </p>

            <p className="mt-2 text-xs tracking-wide text-white/50">
              Published client feedback
            </p>
          </div>

          {/* Decorative Corners */}
          <div className="pointer-events-none absolute left-5 top-5 h-12 w-12 border-l border-t border-[#8580E8]/50" />

          <div className="pointer-events-none absolute bottom-5 right-5 h-12 w-12 border-b border-r border-[#8580E8]/50" />
        </motion.div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-12 flex flex-col items-center justify-between gap-6 text-center md:flex-row md:text-left"
        >
          <p className="font-serif text-xl leading-relaxed text-white/85">
            Let's build a meaningful partnership for your organization.
          </p>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 bg-[#76A3AC] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#8580E8]"
          >
            Start a Conversation

            <ArrowUpRight
              size={17}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>

      </div>
    </section>
  );
}

export default TestimonialsSection;
