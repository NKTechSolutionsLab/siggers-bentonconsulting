
import { motion } from "motion/react";
import {
  ArrowUpRight,
  UsersRound,
  Target,
  TrendingUp,
} from "lucide-react";

const principles = [
  {
    icon: UsersRound,
    title: "People at the Heart of Success",
    description:
      "Building workplaces where employees can thrive and leaders are equipped to lead.",
  },
  {
    icon: Target,
    title: "Strategic HR Partnership",
    description:
      "Aligning people strategies, HR infrastructure, and organizational goals.",
  },
  {
    icon: TrendingUp,
    title: "Strategy Into Action",
    description:
      "Moving beyond identifying HR challenges to implementing practical solutions.",
  },
];

function AboutSection() {
  return (
    <section
      id="about"
      className="relative overflow-hidden bg-[#F5F6F8] py-24 md:py-32"
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />

      <div className="relative mx-auto grid max-w-[1440px] items-center gap-16 px-6 md:px-10 lg:grid-cols-2 lg:gap-24 lg:px-16">

        {/* Image Section */}
        
{/* Consulting Firm Image Section */}
<motion.div
  initial={{ opacity: 0, x: -35 }}
  whileInView={{ opacity: 1, x: 0 }}
  viewport={{ once: true, amount: 0.2 }}
  transition={{ duration: 0.8, ease: "easeOut" }}
  className="relative mx-auto w-full max-w-[540px]"
>
  {/* Decorative Frame */}
  <div className="absolute -left-5 -top-5 h-40 w-40 border-l border-t border-[#8580E8]/50" />

  {/* Firm Image */}
  <div className="relative overflow-hidden border border-[#172F3B]/10 bg-[#DCE3E8] p-2 shadow-xl">
    <img
      src="https://lirp.cdn-website.com/20ab4331/dms3rep/multi/opt/shutterstock_1552678538-640w.jpg"
      alt="Siggers-Benton Consulting firm"
      className="aspect-[5/4] w-full object-cover object-center"
      loading="lazy"
    />

    <div className="absolute inset-2 bg-gradient-to-t from-[#172F3B]/45 via-transparent to-transparent" />
  </div>

  {/* Firm Philosophy Card */}
  <div className="absolute -bottom-7 -right-3 max-w-[290px] bg-[#172F3B] p-6 shadow-xl sm:-right-7">
    <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#9FC2C8]">
      Our Philosophy
    </p>

    <p className="mt-3 font-serif text-xl leading-snug text-white">
      People Are the Heart of Organizational Success.
    </p>

    <div className="mt-4 h-px w-12 bg-[#8580E8]" />

    <p className="mt-3 text-xs font-medium tracking-wide text-white/75">
      Empowered to Make a Difference™
    </p>
  </div>

  {/* Decorative Element */}
  <div className="absolute -bottom-12 -left-5 -z-10 h-28 w-28 bg-[#8580E8]/10" />
</motion.div>


        {/* Content Section */}
        <motion.div
          initial={{ opacity: 0, x: 35 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="pt-4 lg:pt-0"
        >
          {/* Eyebrow */}
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8580E8]" />

            <span className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#536A80] md:text-xs">
              About Siggers-Benton Consulting
            </span>
          </div>

          {/* Heading */}
          <h2 className="max-w-xl font-serif text-4xl font-medium leading-[1.16] tracking-tight text-[#172F3B] md:text-5xl lg:text-[54px]">
            Stronger Organizations
            <span className="text-[#7774D5]">
              {" "}Start With Their People.
            </span>
          </h2>

          {/* Description */}
          <p className="mt-7 text-base leading-8 text-[#52616D]">
            Siggers-Benton Consulting, LLC (SBC) is a full-service
            human resources consulting firm committed to helping
            organizations build stronger teams, effective leaders,
            and sustainable workplaces.
          </p>

          <p className="mt-5 text-base leading-8 text-[#52616D]">
            We partner with nonprofit organizations, higher
            education institutions, small and growing businesses,
            and mission-driven organizations that need experienced
            HR leadership without necessarily building a large
            internal HR function.
          </p>

          <p className="mt-5 text-base leading-8 text-[#52616D]">
            From establishing foundational HR systems to navigating
            complex employee matters and organizational transitions,
            SBC combines strategic thinking with hands-on execution
            to deliver practical solutions tailored to each client's
            needs, culture, and goals.
          </p>

          {/* Principles */}
          <div className="mt-9 space-y-5 border-t border-[#172F3B]/10 pt-8">
            {principles.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.title}
                  className="flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-[#8580E8]/20 bg-white">
                    <Icon
                      size={20}
                      strokeWidth={1.6}
                      className="text-[#7774D5]"
                    />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold tracking-wide text-[#172F3B]">
                      {item.title}
                    </h3>

                    <p className="mt-1 text-sm leading-6 text-[#687681]">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          {/* CTA */}
          <a
            href="#services"
            className="group mt-9 inline-flex items-center gap-3 bg-[#172F3B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.13em] text-white transition-all duration-300 hover:bg-[#7774D5]"
          >
            Explore Our Services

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

export default AboutSection;
