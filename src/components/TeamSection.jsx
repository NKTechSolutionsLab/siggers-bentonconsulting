
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const teamMembers = [
  {
    name: "LaTasha Bryant",
    role: "HR Assistant",
    image:
      "https://static.wixstatic.com/media/cd0f76_55743e1dc41645a5b822e177851aff19~mv2.jpg/v1/fill/w_403%2Ch_334%2Cal_c%2Cq_80%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/LB%20headshot.jpg",
    alt: "LaTasha Bryant, HR Assistant at Siggers-Benton Consulting",
    experience: "10+ Years of Administrative Experience",
    description:
      "LaTasha has been a valued member of SBC since 2021. She supports recruitment and onboarding, employee documentation, HR administration, scheduling, and client support.",
    focus: [
      "Recruitment & Onboarding",
      "HR Administration",
      "Employee Documentation",
      "Client Support",
    ],
  },
  {
    name: "Amber Coren",
    role: "Human Resources Generalist",
    image:
      "https://static.wixstatic.com/media/cd0f76_79628980bb4e49e9a02e7d763a3382b8~mv2.png/v1/fill/w_403%2Ch_334%2Cal_c%2Cq_85%2Cusm_0.66_1.00_0.01%2Cenc_avif%2Cquality_auto/Amber%20headshot.png",
    alt: "Amber Coren, Human Resources Generalist at Siggers-Benton Consulting",
    description:
      "Amber provides comprehensive HR support across SBC's client portfolio, including recruitment, employee relations, benefits administration, policy implementation, compliance, and daily HR operations.",
    focus: [
      "Employee Relations",
      "Benefits Administration",
      "Policy Implementation",
      "HR Operations",
    ],
  },
];

function TeamSection() {
  return (
    <section
      id="team"
      className="relative overflow-hidden bg-[#F5F6F8] py-24 md:py-32"
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
          className="mx-auto mb-16 max-w-3xl text-center"
        >
          <div className="mb-6 flex items-center justify-center gap-3">
            <span className="h-px w-10 bg-[#8580E8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#536A80] md:text-xs">
              Meet Our Team
            </p>

            <span className="h-px w-10 bg-[#8580E8]" />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#172F3B] sm:text-5xl lg:text-[54px]">
            Dedicated People.
            <span className="text-[#7774D5]">
              {" "}Meaningful Support.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#687681] md:text-lg">
            Behind every effective HR partnership is a team that
            understands people, processes, and organizational needs.
            Meet the professionals who help SBC deliver responsive,
            people-focused HR support.
          </p>
        </motion.div>

        {/* Team Cards */}
        <div className="mx-auto grid max-w-5xl grid-cols-1 gap-10 md:grid-cols-2 md:gap-12">

          {teamMembers.map((member, index) => (
            <motion.article
              key={member.name}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: 0.7,
                delay: index * 0.15,
              }}
              className="group overflow-hidden border border-[#172F3B]/10 bg-white shadow-sm transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-[#172F3B]/10"
            >
              {/* Profile Image */}
              <div className="relative overflow-hidden bg-[#DCE3E8]">
                <img
                  src={member.image}
                  alt={member.alt}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#172F3B]/35 via-transparent to-transparent opacity-60" />

                {/* Role Label */}
                <div className="absolute bottom-5 left-5 bg-[#172F3B]/95 px-4 py-3 backdrop-blur-sm">
                  <p className="text-[9px] font-semibold uppercase tracking-[0.17em] text-[#B9D4D8]">
                    {member.role}
                  </p>
                </div>
              </div>

              {/* Profile Content */}
              <div className="p-6 md:p-8">

                <h3 className="font-serif text-2xl font-medium text-[#172F3B]">
                  {member.name}
                </h3>

                {member.experience && (
                  <p className="mt-2 text-xs font-medium tracking-wide text-[#7774D5]">
                    {member.experience}
                  </p>
                )}

                <p className="mt-5 text-sm leading-7 text-[#687681]">
                  {member.description}
                </p>

                {/* Areas of Support */}
                <div className="mt-7 border-t border-[#172F3B]/10 pt-6">
                  <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#536A80]">
                    Areas of Support
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {member.focus.map((item) => (
                      <span
                        key={item}
                        className="border border-[#8580E8]/15 bg-[#F5F6F8] px-3 py-2 text-[10px] font-medium tracking-wide text-[#536A80]"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Bottom Accent */}
                <div className="mt-7 flex items-center justify-between border-t border-[#172F3B]/10 pt-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#7774D5]">
                    Siggers-Benton Consulting
                  </span>

                  <ArrowUpRight
                    size={18}
                    className="text-[#8580E8] transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </div>

              </div>
            </motion.article>
          ))}

        </div>

        {/* Bottom Message */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-16 bg-[#172F3B] px-7 py-9 text-center md:px-12 md:py-12"
        >
          <p className="font-serif text-2xl leading-snug text-white md:text-3xl">
            People-Focused Support.
            <span className="text-[#B9B5FF]">
              {" "}A Stronger Workplace.
            </span>
          </p>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-white/65">
            SBC brings together HR experience and practical support
            to help organizations create effective workplace practices.
          </p>

          <a
            href="#contact"
            className="group mt-7 inline-flex items-center gap-3 bg-[#76A3AC] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#8580E8]"
          >
            Connect With Our Team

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

export default TeamSection;
