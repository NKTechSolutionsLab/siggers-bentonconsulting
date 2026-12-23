
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { motion } from "motion/react";

const HeroSection = () => {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden"
      style={{
        backgroundImage: `
          radial-gradient(
            circle at 82% 20%,
            rgba(133, 128, 232, 0.35),
            transparent 35%
          ),
          linear-gradient(
            120deg,
            #172F3B 0%,
            #344F7E 52%,
            #8580E8 100%
          )
        `,
      }}
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-32 -top-32 h-[450px] w-[450px] rounded-full bg-[#8580E8]/20 blur-[120px]" />

      <div className="relative mx-auto grid min-h-[680px] max-w-[1440px] items-center gap-14 px-6 py-20 md:px-10 lg:grid-cols-2 lg:px-16 lg:py-24">

        {/* Left Content */}
        <motion.div
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative z-10 max-w-2xl"
        >
          {/* Eyebrow */}
          <div className="mb-7 flex items-center gap-3">
            <span className="h-px w-10 bg-[#9FC2C8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#B9D4D8] md:text-xs">
              Full-Service Human Resources Consulting
            </p>
          </div>

          {/* Main Heading */}
          <h1 className="font-serif text-4xl font-medium leading-[1.13] tracking-tight text-white sm:text-5xl lg:text-[64px]">
            Stronger Teams.
            <br />
            Effective Leaders.
            <br />
            <span className="text-[#B9B5FF]">
              Sustainable Workplaces.
            </span>
          </h1>

          {/* Description */}
          <p className="mt-7 max-w-xl text-base leading-8 text-white/80 md:text-lg">
            Siggers-Benton Consulting partners with nonprofits,
            higher education institutions, small and growing
            businesses, and mission-driven organizations to
            strengthen their people practices and organizational
            foundations.
          </p>

          <p className="mt-4 max-w-xl text-sm leading-7 text-white/70 md:text-base">
            From HR strategy and workforce challenges to leadership
            development and organizational change, SBC provides
            practical, customized solutions backed by strategic
            guidance and hands-on support.
          </p>

          {/* CTA Buttons */}
          <div className="mt-9 flex flex-col gap-4 sm:flex-row">

            <a
              href="#contact"
              className="group inline-flex items-center justify-center gap-3 bg-[#76A3AC] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#8580E8]"
            >
              Let's Chat

              <ArrowUpRight
                size={17}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>

            <a
              href="#services"
              className="group inline-flex items-center justify-center gap-3 border border-white/35 px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:border-white hover:bg-white/10"
            >
              Explore Our Services

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </a>

          </div>

          {/* Supporting Credibility */}
          <div className="mt-12 flex items-start gap-4 border-t border-white/20 pt-6">
            <div className="mt-1 h-8 w-1 shrink-0 bg-[#9FC2C8]" />

            <div>
              <p className="text-sm font-semibold text-white">
                Strategic Guidance. Hands-On Support.
              </p>

              <p className="mt-1 text-xs leading-6 text-white/65 md:text-sm">
                Decades of collective HR and executive leadership experience.
              </p>
            </div>
          </div>
        </motion.div>

        {/* Right Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96, x: 25 }}
          animate={{ opacity: 1, scale: 1, x: 0 }}
          transition={{ duration: 1, delay: 0.15, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[540px]"
        >
          {/* Image Frame */}
          <div className="relative overflow-hidden rounded-sm border border-white/20 bg-white/10 p-2 shadow-2xl shadow-black/20">

            <div className="relative aspect-[4/5] overflow-hidden">
              <img
                src="https://images.squarespace-cdn.com/content/v1/686befe349c3452d5541310d/2812a5fd-efd9-4185-947a-7894d91b927a/CPO.jpeg"
                alt="Professional leadership and workplace consulting"
                className="h-full w-full object-cover"
                fetchPriority="high"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#172F3B]/55 via-transparent to-transparent" />
            </div>
          </div>

          {/* Floating Brand Card */}
          <div className="absolute -bottom-7 -left-3 max-w-[270px] border border-white/15 bg-[#172F3B]/95 p-5 shadow-xl backdrop-blur-md sm:-left-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9FC2C8]">
              Our Commitment
            </p>

            <p className="mt-2 font-serif text-xl leading-snug text-white">
              Empowered to Make a Difference™
            </p>
          </div>

          {/* Decorative Accent */}
          <div className="absolute -right-4 -top-4 -z-10 h-32 w-32 border border-[#B9B5FF]/50" />

        </motion.div>
      </div>
    </section>
  );
};

export default HeroSection;
