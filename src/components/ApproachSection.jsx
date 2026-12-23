
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  AlertCircle,
  UsersRound,
  Compass,
} from "lucide-react";

const supportAreas = [
  {
    number: "01",
    icon: Building2,
    title: "Build a Strong HR Foundation",
    description:
      "Establish HR infrastructure, organizational structures, policies, and systems that support your organization's needs.",
  },
  {
    number: "02",
    icon: AlertCircle,
    title: "Address Immediate Workforce Challenges",
    description:
      "Navigate employee relations, workplace concerns, compliance matters, and evolving workforce needs.",
  },
  {
    number: "03",
    icon: UsersRound,
    title: "Strengthen Leadership Capabilities",
    description:
      "Equip executives, managers, and supervisors with practical guidance to lead people effectively.",
  },
  {
    number: "04",
    icon: Compass,
    title: "Plan for the Future",
    description:
      "Develop comprehensive people strategies aligned with your mission, culture, workforce, and business objectives.",
  },
];

function ApproachSection() {
  return (
    <section
      id="approach"
      className="relative overflow-hidden bg-[#EDEFF4] py-24 md:py-32"
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8580E8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#536A80] md:text-xs">
              Our Approach
            </p>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#172F3B] sm:text-5xl lg:text-[56px]">
            Your Organization.
            <br />
            <span className="text-[#7774D5]">
              Your Needs. Our Partnership.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#687681] md:text-lg">
            Every organization is at a different stage in its journey.
            SBC meets you where you are, providing customized HR
            guidance and hands-on support shaped around your mission,
            culture, workforce, and organizational goals.
          </p>
        </motion.div>

        {/* Main Image + Supporting Areas */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-2 lg:gap-16">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative min-h-[420px] overflow-hidden bg-[#172F3B] lg:min-h-[610px]"
          >
            <img
              src="https://cdn.prod.website-files.com/651ae2364fc149ea83aae3ef/6a40ccdfc031eaf8ee4597b9_fractional-hr-leadership-business-meeting.jpeg"
              alt="HR leadership consultant working with an executive team"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Image Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-[#172F3B]/95 via-[#172F3B]/10 to-transparent" />

            {/* Image Content */}
            <div className="absolute bottom-0 left-0 right-0 p-7 md:p-10">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#B9D4D8]">
                The SBC Difference
              </p>

              <h3 className="mt-4 max-w-md font-serif text-3xl leading-snug text-white md:text-4xl">
                Strategic Guidance.
                <br />
                Hands-On HR Support.
              </h3>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/75">
                An experienced strategic partner that works
                alongside your leadership team to turn HR
                challenges into practical solutions.
              </p>
            </div>

            {/* Decorative Frame */}
            <div className="pointer-events-none absolute right-5 top-5 h-20 w-20 border-r border-t border-white/40" />
          </motion.div>

          {/* Support Areas */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col justify-center"
          >
            <div className="mb-8">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7774D5]">
                How We Support You
              </p>

              <h3 className="mt-3 font-serif text-2xl leading-snug text-[#172F3B] md:text-3xl">
                The Right Expertise for Where You Are Today.
              </h3>
            </div>

            <div className="divide-y divide-[#172F3B]/10">
              {supportAreas.map((area, index) => {
                const Icon = area.icon;

                return (
                  <div
                    key={area.number}
                    className="group flex gap-5 py-6 first:pt-0 last:pb-0"
                  >
                    {/* Icon */}
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center border border-[#8580E8]/20 bg-white transition-all duration-300 group-hover:border-[#8580E8]/60 group-hover:bg-[#8580E8]/10">
                      <Icon
                        size={21}
                        strokeWidth={1.6}
                        className="text-[#7774D5]"
                      />
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <div className="mb-2 flex items-center gap-3">
                        <span className="text-[10px] font-semibold tracking-widest text-[#8580E8]">
                          {area.number}
                        </span>

                        <div className="h-px w-6 bg-[#8580E8]/40" />
                      </div>

                      <h4 className="text-base font-semibold text-[#172F3B] transition-colors duration-300 group-hover:text-[#7774D5]">
                        {area.title}
                      </h4>

                      <p className="mt-2 text-sm leading-7 text-[#687681]">
                        {area.description}
                      </p>
                    </div>

                    <span className="hidden pt-5 text-[#8580E8]/50 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1 sm:block">
                      <ArrowUpRight size={18} />
                    </span>
                  </div>
                );
              })}
            </div>
          </motion.div>

        </div>

        {/* Bottom Brand Statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 flex flex-col gap-5 border-t border-[#172F3B]/15 pt-8 md:flex-row md:items-center md:justify-between"
        >
          <p className="max-w-2xl font-serif text-xl leading-relaxed text-[#172F3B] md:text-2xl">
            From day-to-day HR support to executive-level strategy,
            SBC partners with you to strengthen your people practices.
          </p>

          <a
            href="#contact"
            className="group inline-flex shrink-0 items-center gap-3 bg-[#172F3B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#7774D5]"
          >
            Let's Talk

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

export default ApproachSection;
