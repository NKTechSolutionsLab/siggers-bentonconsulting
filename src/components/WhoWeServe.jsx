
import { motion } from "motion/react";
import { ArrowUpRight } from "lucide-react";

const audiences = [
  {
    number: "01",
    title: "Nonprofit Organizations",
    description:
      "Strengthening HR foundations, supporting leadership teams, and building the people practices needed to advance organizational missions.",
    image:
      "https://images.squarespace-cdn.com/content/v1/5748ef421d07c0e0855afd96/1775726244551-HUG8FCGAMAYWY9HG6Y92/nonprofit%2Bboard.png",
    alt: "Nonprofit leaders collaborating during a strategic board meeting",
  },
  {
    number: "02",
    title: "Higher Education",
    description:
      "Supporting educational institutions with experienced HR guidance, workforce solutions, and effective people management.",
    image:
      "https://www.warner.rochester.edu/sites/default/files/2024-10/School-Administrators-Talking.jpg",
    alt: "Education administrators discussing institutional leadership",
  },
  {
    number: "03",
    title: "Small & Growing Businesses",
    description:
      "Establishing HR systems, policies, and people strategies that support business growth and organizational development.",
    image:
      "https://cached.imagescaler.hbpl.co.uk/resize/scaleHeight/815/cached.offlinehbpl.hbpl.co.uk/news/OTM/GettyImages-1261583718.jpg",
    alt: "Small business owners collaborating on business strategy",
  },
  {
    number: "04",
    title: "Mission-Driven Organizations",
    description:
      "Providing strategic HR partnership and practical support to organizations working towards meaningful goals and lasting impact.",
    image:
      "https://d2xsxph8kpxj0f.cloudfront.net/310519663095313660/Skczi3LEo8k9X8Apycs2yj/case-study-nonprofit-i3nMCsNvospW5XD5dxic3W.webp",
    alt: "Mission-driven organization team working together",
  },
];

function WhoWeServe() {
  return (
    <section
      id="who-we-serve"
      className="relative overflow-hidden bg-white py-24 md:py-32"
    >
      {/* Background Accents */}
      <div className="pointer-events-none absolute -right-40 top-20 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Section Heading */}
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
              Who We Serve
            </p>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#172F3B] sm:text-5xl lg:text-[56px]">
            People-Focused Solutions
            <span className="text-[#7774D5]">
              {" "}For Every Organization.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#687681] md:text-lg">
            Every organization has its own mission, culture, and
            workforce challenges. SBC meets clients where they are,
            providing customized HR guidance and hands-on support
            aligned with their organizational needs.
          </p>
        </motion.div>

        {/* Audience Cards */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">

          {audiences.map((audience, index) => (
            <motion.article
              key={audience.number}
              initial={{ opacity: 0, y: 35 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.7,
                delay: index * 0.12,
              }}
              className="group relative isolate min-h-[430px] overflow-hidden bg-[#172F3B] sm:min-h-[460px]"
            >
              {/* Background Image */}
              <img
                src={audience.image}
                alt={audience.alt}
                loading="lazy"
                decoding="async"
                className="absolute inset-0 -z-20 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 -z-10 bg-gradient-to-t from-[#102630] via-[#172F3B]/45 to-[#172F3B]/10 transition-opacity duration-500 group-hover:opacity-90" />

              {/* Card Content */}
              <div className="flex h-full min-h-[430px] flex-col justify-between p-6 sm:min-h-[460px] md:p-7">

                {/* Number */}
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold tracking-[0.2em] text-[#B9D4D8]">
                    {audience.number}
                  </span>

                  <span className="h-px w-10 bg-white/50 transition-all duration-300 group-hover:w-16 group-hover:bg-[#B9B5FF]" />
                </div>

                {/* Text */}
                <div>
                  <div className="mb-4 h-1 w-10 bg-[#76A3AC] transition-all duration-300 group-hover:w-16 group-hover:bg-[#B9B5FF]" />

                  <h3 className="max-w-[260px] font-serif text-2xl font-medium leading-snug text-white">
                    {audience.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-white/75">
                    {audience.description}
                  </p>

                  <a
                    href="#contact"
                    aria-label={`Discuss HR support for ${audience.title}`}
                    className="mt-6 inline-flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#B9D4D8] transition-colors duration-300 hover:text-white"
                  >
                    Discuss Your Needs

                    <ArrowUpRight
                      size={16}
                      className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                    />
                  </a>
                </div>
              </div>
            </motion.article>
          ))}

        </div>

        {/* Bottom Statement */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mt-14 border-l-2 border-[#8580E8] pl-6 md:mt-16 md:pl-8"
        >
          <p className="max-w-3xl font-serif text-xl leading-relaxed text-[#172F3B] md:text-2xl">
            Whatever stage your organization is in, the right people
            strategy can make a meaningful difference.
          </p>
        </motion.div>

      </div>
    </section>
  );
}

export default WhoWeServe;
