
import { motion } from "motion/react";
import {
  ArrowUpRight,
  Mail,
  Phone,
  MapPin,
  Send,
} from "lucide-react";

const services = [
  "HR Strategy & Organizational Planning",
  "Employee Handbooks & Policy Development",
  "Compensation & Salary Assessments",
  "Talent Acquisition & Executive Search",
  "Workplace Culture & Inclusion",
  "Leadership & Management Development",
  "Interim & Fractional HR Leadership",
  "Payroll, Benefits & HR Operations",
  "HR Compliance, Assessments & Audits",
  "Employee Relations & Performance Management",
  "Executive Coaching",
  "General HR Consultation",
];

function ContactSection() {
  const handleSubmit = (event) => {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const name = formData.get("name");
    const email = formData.get("email");
    const organization = formData.get("organization");
    const service = formData.get("service");
    const message = formData.get("message");

    const subject = `Website Enquiry - ${organization || name}`;

    const body = `
Hello Siggers-Benton Consulting,

I would like to discuss your HR consulting services.

Name: ${name}
Email: ${email}
Organization: ${organization || "Not provided"}
Service of Interest: ${service}

Message:
${message}

Regards,
${name}
`;

    const mailto = `mailto:lsiggers@siggers-bentonconsulting.com?subject=${encodeURIComponent(
      subject
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#EDEFF4] py-24 md:py-32"
    >
      {/* Background Accents */}
      <div className="pointer-events-none absolute -left-40 top-20 h-96 w-96 rounded-full bg-[#8580E8]/10 blur-[120px]" />

      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-[#76A3AC]/10 blur-[120px]" />

      <div className="relative mx-auto max-w-[1440px] px-6 md:px-10 lg:px-16">

        {/* Section Heading */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="mb-14 max-w-3xl"
        >
          <div className="mb-6 flex items-center gap-3">
            <span className="h-px w-10 bg-[#8580E8]" />

            <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#536A80] md:text-xs">
              Contact Us
            </p>
          </div>

          <h2 className="font-serif text-4xl font-medium leading-[1.15] tracking-tight text-[#172F3B] sm:text-5xl lg:text-[56px]">
            Let's Start a
            <span className="text-[#7774D5]">
              {" "}Meaningful Conversation.
            </span>
          </h2>

          <p className="mt-6 max-w-2xl text-base leading-8 text-[#687681] md:text-lg">
            Every organization has unique people and workplace
            challenges. Tell us about your priorities, and let's
            explore how Siggers-Benton Consulting can support
            your organization's needs.
          </p>
        </motion.div>

        {/* Contact Layout */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">

          {/* Left Contact Information */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="relative flex flex-col overflow-hidden bg-[#172F3B] p-8 shadow-xl md:p-10"
          >
            {/* Gradient Glow */}
            <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#8580E8]/25 blur-[100px]" />

            <div className="relative z-10">

              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#9FC2C8]">
                Get in Touch
              </p>

              <h3 className="mt-4 max-w-sm font-serif text-3xl leading-snug text-white md:text-4xl">
                Your People.
                <br />
                Your Organization.
                <br />
                Our Partnership.
              </h3>

              <p className="mt-6 text-sm leading-7 text-white/65">
                Whether you need strategic HR guidance,
                additional HR capacity, or support navigating
                a workplace challenge, we'd be glad to hear
                from you.
              </p>

              {/* Contact Details */}
              <div className="mt-12 space-y-8">

                {/* Email */}
                <a
                  href="mailto:lsiggers@siggers-bentonconsulting.com"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5 transition-colors group-hover:bg-[#8580E8]/20">
                    <Mail size={19} className="text-[#B9B5FF]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC2C8]">
                      Email Us
                    </p>

                    <p className="mt-2 break-all text-sm text-white transition-colors group-hover:text-[#B9B5FF]">
                      lsiggers@siggers-bentonconsulting.com
                    </p>
                  </div>
                </a>

                {/* Primary Phone */}
                <a
                  href="tel:+16179823995"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5 transition-colors group-hover:bg-[#8580E8]/20">
                    <Phone size={19} className="text-[#B9B5FF]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC2C8]">
                      Call Us
                    </p>

                    <p className="mt-2 text-sm text-white transition-colors group-hover:text-[#B9B5FF]">
                      617-982-3995
                    </p>
                  </div>
                </a>

                {/* Office Phone */}
                <a
                  href="tel:+18578884631"
                  className="group flex items-start gap-4"
                >
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5 transition-colors group-hover:bg-[#8580E8]/20">
                    <Phone size={19} className="text-[#B9B5FF]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC2C8]">
                      Office Phone
                    </p>

                    <p className="mt-2 text-sm text-white transition-colors group-hover:text-[#B9B5FF]">
                      857-888-4631
                    </p>
                  </div>
                </a>

                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center border border-white/15 bg-white/5">
                    <MapPin size={19} className="text-[#B9B5FF]" />
                  </div>

                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#9FC2C8]">
                      Location
                    </p>

                    <p className="mt-2 text-sm text-white">
                      Hyde Park, MA 02136
                    </p>
                  </div>
                </div>

              </div>

              {/* Bottom Brand Statement */}
              <div className="mt-14 border-t border-white/15 pt-7">
                <p className="font-serif text-xl text-white">
                  Empowered to Make a Difference™
                </p>

                <p className="mt-2 text-xs text-white/50">
                  Siggers-Benton Consulting, LLC
                </p>
              </div>

            </div>
          </motion.div>

          {/* Right Enquiry Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
            className="border border-[#172F3B]/10 bg-white p-7 shadow-sm md:p-10 lg:p-12"
          >

            <div className="mb-9">
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#7774D5]">
                Send an Enquiry
              </p>

              <h3 className="mt-3 font-serif text-3xl text-[#172F3B] md:text-4xl">
                How Can We Help?
              </h3>

              <p className="mt-3 text-sm leading-7 text-[#687681]">
                Share a little information about your organization
                and what you are looking for.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">

              {/* Name + Email */}
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">

                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-semibold text-[#172F3B]"
                  >
                    Full Name <span className="text-[#7774D5]">*</span>
                  </label>

                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    placeholder="Your name"
                    className="w-full border border-[#172F3B]/15 bg-[#F8F9FB] px-4 py-3.5 text-sm text-[#172F3B] outline-none transition-all placeholder:text-[#9AA5AE] focus:border-[#8580E8] focus:ring-2 focus:ring-[#8580E8]/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-semibold text-[#172F3B]"
                  >
                    Business Email <span className="text-[#7774D5]">*</span>
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    placeholder="name@company.com"
                    className="w-full border border-[#172F3B]/15 bg-[#F8F9FB] px-4 py-3.5 text-sm text-[#172F3B] outline-none transition-all placeholder:text-[#9AA5AE] focus:border-[#8580E8] focus:ring-2 focus:ring-[#8580E8]/10"
                  />
                </div>

              </div>

              {/* Organization */}
              <div>
                <label
                  htmlFor="contact-organization"
                  className="mb-2 block text-xs font-semibold text-[#172F3B]"
                >
                  Organization
                </label>

                <input
                  id="contact-organization"
                  name="organization"
                  type="text"
                  autoComplete="organization"
                  placeholder="Your organization name"
                  className="w-full border border-[#172F3B]/15 bg-[#F8F9FB] px-4 py-3.5 text-sm text-[#172F3B] outline-none transition-all placeholder:text-[#9AA5AE] focus:border-[#8580E8] focus:ring-2 focus:ring-[#8580E8]/10"
                />
              </div>

              {/* Service Selection */}
              <div>
                <label
                  htmlFor="contact-service"
                  className="mb-2 block text-xs font-semibold text-[#172F3B]"
                >
                  Area of Interest <span className="text-[#7774D5]">*</span>
                </label>

                <select
                  id="contact-service"
                  name="service"
                  required
                  defaultValue=""
                  className="w-full appearance-none border border-[#172F3B]/15 bg-[#F8F9FB] px-4 py-3.5 text-sm text-[#687681] outline-none transition-all focus:border-[#8580E8] focus:ring-2 focus:ring-[#8580E8]/10"
                >
                  <option value="" disabled>
                    Select a service
                  </option>

                  {services.map((service) => (
                    <option key={service} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
              </div>

              {/* Message */}
              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-xs font-semibold text-[#172F3B]"
                >
                  How Can We Support You?{" "}
                  <span className="text-[#7774D5]">*</span>
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  required
                  rows="5"
                  placeholder="Tell us about your organization's needs or challenges..."
                  className="w-full resize-y border border-[#172F3B]/15 bg-[#F8F9FB] px-4 py-4 text-sm leading-7 text-[#172F3B] outline-none transition-all placeholder:text-[#9AA5AE] focus:border-[#8580E8] focus:ring-2 focus:ring-[#8580E8]/10"
                />
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-3 bg-[#172F3B] px-7 py-4 text-xs font-semibold uppercase tracking-[0.15em] text-white transition-all duration-300 hover:bg-[#7774D5]"
              >
                Send Your Enquiry

                <Send
                  size={16}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>

              <p className="text-center text-[11px] leading-5 text-[#8A969F]">
                Your enquiry will open in your email application
                with the details pre-filled.
              </p>

            </form>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

export default ContactSection;
