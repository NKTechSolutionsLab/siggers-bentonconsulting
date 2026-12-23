
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  ChevronRight,
} from "lucide-react";

const footerLinks = {
  explore: [
    { name: "Home", href: "#home" },
    { name: "About SBC", href: "#about" },
    { name: "Our Approach", href: "#approach" },
    { name: "Meet Our Founder", href: "#founder" },
    { name: "Our Team", href: "#team" },
    { name: "Client Testimonials", href: "#testimonials" },
  ],

  services: [
    { name: "HR Strategy & Planning", href: "#services" },
    { name: "Talent Acquisition", href: "#services" },
    { name: "Employee Relations", href: "#services" },
    { name: "HR Compliance", href: "#services" },
    { name: "Leadership Development", href: "#services" },
    { name: "Executive Coaching", href: "#services" },
  ],
};

function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#122833] text-white">

      {/* Background Accent */}
      <div className="pointer-events-none absolute -right-40 -top-40 h-[450px] w-[450px] rounded-full bg-[#8580E8]/15 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Main Footer */}
        <div className="grid grid-cols-1 gap-14 border-b border-white/10 py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr] lg:gap-12 lg:py-20">

          {/* Brand Column */}
          <div>
            <a
              href="#home"
              aria-label="Siggers-Benton Consulting home"
              className="inline-flex flex-col"
            >
              <span className="font-serif text-xl font-semibold tracking-[0.1em] text-white md:text-2xl">
                SIGGERS-BENTON
              </span>

              <span className="mt-1 text-[9px] font-medium tracking-[0.4em] text-[#9FC2C8]">
                CONSULTING
              </span>
            </a>

            <p className="mt-7 max-w-sm text-sm leading-7 text-white/60">
              A full-service human resources consulting firm
              helping organizations build stronger teams,
              effective leaders, and sustainable workplaces.
            </p>

            <p className="mt-6 font-serif text-lg text-[#B9B5FF]">
              Empowered to Make a Difference™
            </p>

            <a
              href="#contact"
              className="group mt-8 inline-flex items-center gap-3 border border-[#76A3AC]/60 px-5 py-3 text-[10px] font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:border-[#8580E8] hover:bg-[#8580E8]"
            >
              Let's Connect

              <ArrowUpRight
                size={15}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </a>
          </div>

          {/* Explore Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9FC2C8]">
              Explore
            </h3>

            <ul className="mt-7 space-y-4">
              {footerLinks.explore.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors duration-300 hover:text-[#B9B5FF]"
                  >
                    <ChevronRight
                      size={13}
                      className="text-[#76A3AC] transition-transform duration-300 group-hover:translate-x-1"
                    />

                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services Links */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9FC2C8]">
              Our Services
            </h3>

            <ul className="mt-7 space-y-4">
              {footerLinks.services.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="group inline-flex items-center gap-2 text-sm text-white/65 transition-colors duration-300 hover:text-[#B9B5FF]"
                  >
                    <ChevronRight
                      size={13}
                      className="text-[#76A3AC] transition-transform duration-300 group-hover:translate-x-1"
                    />

                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9FC2C8]">
              Get in Touch
            </h3>

            <div className="mt-7 space-y-6">

              {/* Email */}
              <a
                href="mailto:lsiggers@siggers-bentonconsulting.com"
                className="group flex items-start gap-3"
              >
                <Mail
                  size={18}
                  className="mt-1 shrink-0 text-[#9FC2C8] transition-colors group-hover:text-[#B9B5FF]"
                />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                    Email
                  </p>

                  <p className="mt-1 break-all text-sm leading-6 text-white/75 transition-colors group-hover:text-white">
                    lsiggers@siggers-bentonconsulting.com
                  </p>
                </div>
              </a>

              {/* Phone */}
              <a
                href="tel:+16179823995"
                className="group flex items-start gap-3"
              >
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#9FC2C8] transition-colors group-hover:text-[#B9B5FF]"
                />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                    Call Us
                  </p>

                  <p className="mt-1 text-sm text-white/75 transition-colors group-hover:text-white">
                    617-982-3995
                  </p>
                </div>
              </a>

              {/* Office Phone */}
              <a
                href="tel:+18578884631"
                className="group flex items-start gap-3"
              >
                <Phone
                  size={18}
                  className="mt-1 shrink-0 text-[#9FC2C8] transition-colors group-hover:text-[#B9B5FF]"
                />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                    Office
                  </p>

                  <p className="mt-1 text-sm text-white/75 transition-colors group-hover:text-white">
                    857-888-4631
                  </p>
                </div>
              </a>

              {/* Location */}
              <div className="flex items-start gap-3">
                <MapPin
                  size={18}
                  className="mt-1 shrink-0 text-[#9FC2C8]"
                />

                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-white/40">
                    Based In
                  </p>

                  <p className="mt-1 text-sm text-white/75">
                    Hyde Park, Massachusetts
                  </p>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="flex flex-col items-center justify-between gap-5 py-7 text-center sm:flex-row sm:text-left">

          <p className="text-xs leading-6 text-white/45">
            © {new Date().getFullYear()} Siggers-Benton Consulting, LLC.
            All rights reserved.
          </p>

          <a
            href="#home"
            className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/55 transition-colors hover:text-[#B9B5FF]"
          >
            Back to Top

            <span className="transition-transform duration-300 group-hover:-translate-y-1">
              ↑
            </span>
          </a>

        </div>

      </div>
    </footer>
  );
}

export default Footer;
