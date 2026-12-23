
import {
  HeartHandshake,
  GraduationCap,
  BriefcaseBusiness,
  Building2,
} from "lucide-react";

const trustItems = [
  {
    icon: HeartHandshake,
    title: "Nonprofit Organizations",
    description: "Supporting teams and organizations driven by purpose.",
  },
  {
    icon: GraduationCap,
    title: "Higher Education",
    description: "Strengthening people practices within educational institutions.",
  },
  {
    icon: BriefcaseBusiness,
    title: "Small & Growing Businesses",
    description: "Building HR foundations that support organizational growth.",
  },
  {
    icon: Building2,
    title: "Mission-Driven Organizations",
    description: "Aligning people strategies with organizational missions.",
  },
];

function TrustBar() {
  return (
    <section
      aria-label="Organizations served by Siggers-Benton Consulting"
      className="relative overflow-hidden bg-[#172F3B] py-12 md:py-16"
    >
      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-20 top-0 h-64 w-64 rounded-full bg-[#8580E8]/10 blur-[100px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Section Intro */}
        <div className="mb-12 text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9FC2C8] md:text-xs">
            Who We Partner With
          </p>

          <h2 className="mt-3 font-serif text-2xl leading-snug text-white md:text-3xl">
            People-Focused Solutions for Every Organization
          </h2>

          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/60">
            SBC partners with organizations at different stages of
            growth, providing strategic HR guidance and practical
            support tailored to their needs.
          </p>
        </div>

        {/* Client Categories */}
        <div className="grid grid-cols-1 gap-9 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">

          {trustItems.map((item, index) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className={`group flex items-start gap-4 px-4 lg:px-7 ${
                  index !== 0
                    ? "lg:border-l lg:border-white/15"
                    : ""
                }`}
              >
                {/* Icon */}
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full border border-[#9FC2C8]/30 bg-white/5 transition-all duration-300 group-hover:border-[#8580E8]/60 group-hover:bg-[#8580E8]/15">
                  <Icon
                    size={22}
                    strokeWidth={1.5}
                    className="text-[#9FC2C8] transition-colors duration-300 group-hover:text-[#B9B5FF]"
                  />
                </div>

                {/* Content */}
                <div>
                  <h3 className="text-sm font-semibold leading-6 tracking-wide text-white">
                    {item.title}
                  </h3>

                  <p className="mt-2 max-w-[220px] text-xs leading-6 text-white/60">
                    {item.description}
                  </p>
                </div>
              </div>
            );
          })}

        </div>

        {/* Experience Statement */}
        <div className="mt-12 border-t border-white/15 pt-7 text-center">
          <p className="text-sm leading-7 text-white/75">
            Bringing{" "}
            <span className="font-semibold text-[#B9B5FF]">
              decades of collective HR and executive leadership experience
            </span>{" "}
            to organizations across industries throughout the United States.
          </p>
        </div>

      </div>
    </section>
  );
}

export default TrustBar;
