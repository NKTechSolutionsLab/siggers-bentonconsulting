
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Building2,
  FileText,
  BadgeDollarSign,
  Search,
  HeartHandshake,
  UsersRound,
  BriefcaseBusiness,
  Wallet,
  ShieldCheck,
  UserRoundCheck,
  GraduationCap,
} from "lucide-react";

const serviceGroups = [
  {
    number: "01",
    title: "HR Strategy & Infrastructure",
    description:
      "Establishing strong HR foundations, effective systems, and people strategies that support organizational goals.",
    services: [
      {
        icon: Building2,
        title: "HR Strategy & Organizational Planning",
        description:
          "HR infrastructure, organizational structures, policies, systems, and people strategies.",
      },
      {
        icon: FileText,
        title: "Employee Handbooks & Policy Development",
        description:
          "Practical workplace policies that establish clear expectations and promote consistency.",
      },
      {
        icon: BadgeDollarSign,
        title: "Compensation, Pay Equity & Salary Assessments",
        description:
          "Competitive and equitable salary structures that support recruitment and retention.",
      },
      {
        icon: ShieldCheck,
        title: "HR Compliance, Assessments & Audits",
        description:
          "Reviewing HR practices and documentation to identify gaps and reduce organizational risk.",
      },
    ],
  },
  {
    number: "02",
    title: "People & Workplace Operations",
    description:
      "Helping organizations attract, support, and manage people while creating effective workplace environments.",
    services: [
      {
        icon: Search,
        title: "Talent Acquisition & Executive Search",
        description:
          "Recruitment support from position development and sourcing through selection and onboarding.",
      },
      {
        icon: HeartHandshake,
        title: "Workplace Culture, Inclusion & Belonging",
        description:
          "Strengthening employee engagement, communication, inclusion, and workplace culture.",
      },
      {
        icon: Wallet,
        title: "Payroll, Benefits & HR Operations",
        description:
          "Supporting payroll, benefits administration, HR systems, and employee lifecycle processes.",
      },
      {
        icon: UserRoundCheck,
        title: "Employee Relations & Performance Management",
        description:
          "Guidance on performance concerns, investigations, conflict resolution, and sensitive workplace matters.",
      },
    ],
  },
  {
    number: "03",
    title: "Leadership & Executive Development",
    description:
      "Providing experienced leadership support and helping executives and managers navigate organizational change.",
    services: [
      {
        icon: GraduationCap,
        title: "Leadership & Management Development",
        description:
          "Equipping leaders with tools for performance management, accountability, and difficult conversations.",
      },
      {
        icon: BriefcaseBusiness,
        title: "Interim & Fractional HR Leadership",
        description:
          "Experienced HR leadership during transitions, growth, restructuring, and vacancies.",
      },
      {
        icon: UsersRound,
        title: "Executive Coaching",
        description:
          "Strengthening executive presence, communication, decision-making, and leadership effectiveness.",
      },
    ],
  },
];

function ServicesSection() {
  return (
    <section
      id="services"
      className="relative overflow-hidden bg-[#F5F6F8] py-24 md:py-32"
    >
      {/* Background Accents */}
      <div className="pointer-events-none absolute -left-40 top-40 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#76A3AC]/10 blur-[120px]" />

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
              Our Services
            </p>

            <span className="h-px w-10 bg-[#8580E8]" />
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#172F3B] sm:text-5xl lg:text-[56px]">
            HR Solutions That
            <span className="text-[#7774D5]">
              {" "}Move Organizations Forward.
            </span>
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#687681] md:text-lg">
            Every organization has different people, priorities,
            and challenges. SBC provides customized HR solutions,
            combining strategic guidance with hands-on support
            to help organizations build stronger workplaces.
          </p>
        </motion.div>

        {/* Service Groups */}
        <div className="grid grid-cols-1 items-stretch gap-7 lg:grid-cols-3">

          {serviceGroups.map((group, index) => (
            <motion.article
              key={group.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className="group flex flex-col border border-[#172F3B]/10 bg-white p-6 shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#8580E8]/40 hover:shadow-xl hover:shadow-[#172F3B]/5 md:p-8"
            >
              {/* Group Header */}
              <div className="mb-7 border-b border-[#172F3B]/10 pb-6">

                <div className="mb-5 flex items-center justify-between">
                  <span className="font-serif text-3xl text-[#8580E8]/60">
                    {group.number}
                  </span>

                  <span className="h-10 w-10 bg-[#8580E8]/10 transition-colors duration-300 group-hover:bg-[#8580E8]/20" />
                </div>

                <h3 className="font-serif text-2xl font-medium leading-snug text-[#172F3B]">
                  {group.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-[#687681]">
                  {group.description}
                </p>
              </div>

              {/* Individual Services */}
              <div className="flex flex-1 flex-col gap-6">

                {group.services.map((service) => {
                  const Icon = service.icon;

                  return (
                    <div
                      key={service.title}
                      className="flex items-start gap-4"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-[#8580E8]/20 bg-[#F5F6F8] transition-colors duration-300 group-hover:bg-[#8580E8]/10">
                        <Icon
                          size={19}
                          strokeWidth={1.6}
                          className="text-[#7774D5]"
                        />
                      </div>

                      <div>
                        <h4 className="text-sm font-semibold leading-6 text-[#172F3B]">
                          {service.title}
                        </h4>

                        <p className="mt-1.5 text-xs leading-6 text-[#687681]">
                          {service.description}
                        </p>
                      </div>
                    </div>
                  );
                })}

              </div>

              {/* Card Footer */}
              <div className="mt-8 border-t border-[#172F3B]/10 pt-5">
                <a
                  href="#contact"
                  className="group/link inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#536A80] transition-colors duration-300 hover:text-[#7774D5]"
                >
                  Discuss Your HR Needs

                  <ArrowUpRight
                    size={15}
                    className="transition-transform duration-300 group-hover/link:translate-x-1 group-hover/link:-translate-y-1"
                  />
                </a>
              </div>
            </motion.article>
          ))}

        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="relative mt-16 overflow-hidden bg-[#172F3B] px-7 py-10 md:flex md:items-center md:justify-between md:px-12 md:py-12"
        >
          {/* Background Glow */}
          <div className="pointer-events-none absolute -right-20 -top-28 h-64 w-64 rounded-full bg-[#8580E8]/30 blur-[90px]" />

          <div className="relative z-10 max-w-2xl">
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9FC2C8]">
              Let's Work Together
            </p>

            <h3 className="mt-3 font-serif text-2xl leading-snug text-white md:text-3xl">
              The Right HR Support Starts With a Conversation.
            </h3>

            <p className="mt-3 text-sm leading-7 text-white/65">
              Tell us about your organization's needs.
              Let's explore how SBC can support your people and goals.
            </p>
          </div>

          <a
            href="#contact"
            className="group relative z-10 mt-7 inline-flex shrink-0 items-center justify-center gap-3 bg-[#76A3AC] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#8580E8] md:mt-0"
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

export default ServicesSection;
