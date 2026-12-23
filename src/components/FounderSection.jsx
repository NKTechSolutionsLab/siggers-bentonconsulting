
import { motion } from "motion/react";
import {
  ArrowUpRight,
  GraduationCap,
  BriefcaseBusiness,
  UsersRound,
  Building2,
} from "lucide-react";

const leadershipHighlights = [
  {
    icon: GraduationCap,
    title: "Higher Education",
    description: "Leadership experience in educational institutions.",
  },
  {
    icon: UsersRound,
    title: "Nonprofit Leadership",
    description: "Supporting organizations and strengthening communities.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Human Resources",
    description: "Strategic HR, operations, and workforce development.",
  },
  {
    icon: Building2,
    title: "Organizational Transformation",
    description: "Leading organizations through change and development.",
  },
];

function FounderSection() {
  return (
    <section
      id="founder"
      className="relative overflow-hidden bg-[#172F3B] py-24 md:py-32"
    >
      {/* Background Glow */}
      <div className="pointer-events-none absolute -right-40 top-0 h-[500px] w-[500px] rounded-full bg-[#8580E8]/20 blur-[130px]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-24 lg:px-16">

        {/* Founder Image */}
        <motion.div
          initial={{ opacity: 0, x: -35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-[490px]"
        >
          {/* Decorative Frame */}
          <div className="absolute -left-5 -top-5 h-36 w-36 border-l border-t border-[#B9B5FF]/50" />

          <div className="relative overflow-hidden border border-white/15 bg-white/10 p-2 shadow-2xl shadow-black/20">
            <img
              src="https://static.wixstatic.com/media/cd0f76_5b21786700184dfb816282eb05292939~mv2.png/v1/fill/w_403%2Ch_334%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/ChatGPT%20Image%20Sep%2022%2C%202026%2C%2007_17_38%20PM.png"
              alt="Lauretta Siggers-Benton, CEO and Founder of Siggers-Benton Consulting"
              className="aspect-[4/4.5] w-full object-cover object-top"
              loading="lazy"
            />

            <div className="absolute inset-2 bg-gradient-to-t from-[#172F3B]/70 via-transparent to-transparent" />
          </div>

          {/* Founder Identity Card */}
          <div className="absolute -bottom-7 -right-3 max-w-[290px] border border-white/10 bg-[#263F58]/95 p-6 shadow-xl backdrop-blur-md sm:-right-7">
            <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#B9D4D8]">
              CEO & Founder
            </p>

            <h3 className="mt-2 font-serif text-xl text-white">
              Lauretta Siggers-Benton
            </h3>

            <p className="mt-2 text-xs tracking-wider text-white/65">
              MBA · CHRM
            </p>

            <div className="mt-4 h-px w-12 bg-[#8580E8]" />

            <p className="mt-3 text-xs leading-5 text-white/65">
              Empowered to Make a Difference™
            </p>
          </div>

          {/* Decorative Accent */}
          <div className="absolute -bottom-12 -left-5 -z-10 h-28 w-28 bg-[#8580E8]/15" />
        </motion.div>

        {/* Founder Content */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-5 lg:pt-0"
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#9FC2C8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B9D4D8] md:text-xs">
              Meet Our Founder
            </p>
          </div>

          {/* Heading */}
          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-white sm:text-5xl">
            Leadership Built on
            <span className="text-[#B9B5FF]">
              {" "}Experience & Purpose.
            </span>
          </h2>

          {/* Founder Name */}
          <div className="mt-8">
            <h3 className="font-serif text-2xl text-white">
              Lauretta Siggers-Benton
            </h3>

            <p className="mt-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#9FC2C8]">
              CEO & Founder · MBA · CHRM
            </p>
          </div>

          {/* Biography */}
          <p className="mt-7 text-base leading-8 text-white/75">
            Lauretta Siggers-Benton is an accomplished executive,
            entrepreneur, and human resources leader with more than
            30 years of experience spanning higher education,
            nonprofit leadership, operations, human resources,
            and organizational transformation.
          </p>

          <p className="mt-5 text-base leading-8 text-white/75">
            Through Siggers-Benton Consulting, she partners with
            organizations to strengthen people, strategy,
            infrastructure, and leadership.
          </p>

          <p className="mt-5 text-base leading-8 text-white/75">
            She also serves as Executive Advisor and Interim Vice
            President of Institutional Advancement and the RCC
            Foundation at Roxbury Community College. Her leadership
            extends into community and board service, including
            an appointment to the Commonwealth Health Insurance
            Connector Authority Board.
          </p>

          {/* Leadership Experience */}
          <div className="mt-9 border-t border-white/15 pt-8">
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9FC2C8]">
              Areas of Leadership Experience
            </p>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 sm:grid-cols-2">
              {leadershipHighlights.map((item) => {
                const Icon = item.icon;

                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3"
                  >
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/15 bg-white/5">
                      <Icon
                        size={19}
                        strokeWidth={1.5}
                        className="text-[#B9B5FF]"
                      />
                    </div>

                    <div>
                      <h4 className="text-sm font-semibold text-white">
                        {item.title}
                      </h4>

                      <p className="mt-1 text-xs leading-6 text-white/55">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <a
            href="#contact"
            className="group mt-10 inline-flex items-center gap-3 bg-[#76A3AC] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#8580E8]"
          >
            Connect With SBC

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

export default FounderSection;
