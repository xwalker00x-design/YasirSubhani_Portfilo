import { Link } from "react-router-dom";
import { usePageTitle } from "../../hooks/usePageTitle";

const services = [
  {
    title: "Websites and web apps",
    text: "React, Next.js, and TypeScript sites and dashboards. Landing pages, admin panels, and client portals that stay fast on mobile.",
  },
  {
    title: "Mobile app development",
    text: "Flutter apps for Android and iOS, including Play Store and App Store release. Auth, live data, and the screens people use every day.",
  },
  {
    title: "SaaS products",
    text: "Multi-tenant products from the first version to production: accounts, APIs, dashboards, and the features a team actually logs into.",
  },
  {
    title: "Backend and databases",
    text: "Laravel and Node.js APIs, PostgreSQL and MongoDB, and Rust when a service needs to be fast and safe.",
  },
  {
    title: "AI features",
    text: "Assistants, search, and automation inside the product. Claude, Gemini, and GPT used to do a job, not as a demo chatbot.",
  },
  {
    title: "Freelance, remote from Kolkata",
    text: "You work with me directly. Web, mobile, and SaaS for clients in India and overseas. Monday–Saturday, IST, reply within one business day.",
  },
];

type ServicesProps = { asPage?: boolean };

const Services = ({ asPage = false }: ServicesProps) => {
  usePageTitle(
    asPage
      ? "Services | AI Agents, Web, Mobile & SaaS — Yasir Subhani"
      : "Yasir Subhani | AI Agent Manager & Full-Stack Developer",
    asPage
      ? "Hire Yasir Subhani for AI agents, React/Next/TypeScript web apps, Flutter mobile, SaaS products, and RealtorOne client workflows. Remote from Kolkata."
      : "AI Agent Manager and full-stack developer in Kolkata. AI agents for client workflows, React/Next/TypeScript, Flutter, and RealtorOne Pull SaaS.",
    asPage ? "/services" : "/",
  );

  return (
    <div
      className={`mx-auto max-w-7xl px-6 sm:px-16 ${
        asPage ? "bg-[#101411] pb-20 pt-28 text-[#f4efe6]" : "py-16"
      }`}
    >
      <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#d4784a]">
        Services
      </p>
      {asPage ? (
        <h1 className="mt-4 max-w-3xl font-['Fraunces',serif] text-[36px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[48px]">
          Web, mobile, SaaS, and AI. One developer.
        </h1>
      ) : (
        <h2 className="mt-4 max-w-3xl font-['Fraunces',serif] text-[36px] font-medium leading-[1.05] tracking-[-0.03em] sm:text-[48px]">
          What I actually build.
        </h2>
      )}
      <p className="mt-4 max-w-2xl text-[16px] leading-relaxed text-[#c9c2b4] sm:text-[17px]">
        Freelance full-stack work in Kolkata: React and Next.js websites, Flutter and Android apps, Laravel and Node backends, SaaS products, and AI features inside software you already run.
      </p>

      <div className="mt-10 grid gap-4 md:grid-cols-2">
        {services.map((service, index) => (
          <article
            key={service.title}
            className="rounded-2xl border border-[#f4efe6]/10 bg-[#1a1f1c] p-6"
          >
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f877a]">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-2 font-['Fraunces',serif] text-2xl text-[#f4efe6]">{service.title}</h3>
            <p className="mt-2 leading-relaxed text-[#c9c2b4]">{service.text}</p>
          </article>
        ))}
      </div>

      <p className="mt-6 text-sm text-[#8f877a]">
        <Link to="/projects" className="text-[#d4784a] hover:text-[#f4efe6]">
          See shipped work
        </Link>
        {" · "}
        <Link to="/#contact" className="text-[#d4784a] hover:text-[#f4efe6]">
          Start a project
        </Link>
      </p>
    </div>
  );
};

export default Services;
