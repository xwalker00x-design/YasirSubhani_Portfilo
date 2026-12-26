import { motion, useReducedMotion } from "framer-motion";
import { loadResumeDataAsync, toPdfOptions } from "../../data/resumeStore";
import { downloadResumePdf } from "../../utils/resumePdf";
import { usePageTitle } from "../../hooks/usePageTitle";

const Hero = () => {
  const reduceMotion = useReducedMotion();

  usePageTitle(
    "Yasir Subhani | AI Agent Manager & Full-Stack Developer",
    "AI Agent Manager and full-stack developer in Kolkata. AI agents for client workflows, React/Next.js/TypeScript, Flutter apps, and RealtorOne Pull SaaS. Remote worldwide.",
    "/",
  );

  const handleQuickDownloadResume = async () => {
    const data = await loadResumeDataAsync();
    downloadResumePdf(data.personal, "YasirSubhani-Resume.pdf", toPdfOptions(data));
  };

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  };

  return (
    <section className="relative min-h-[100svh] w-full overflow-x-clip bg-[#101411] text-[#f4efe6]">
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 18% 20%, rgba(212,120,74,0.18), transparent 32%), radial-gradient(circle at 80% 70%, rgba(90,122,110,0.22), transparent 36%)",
        }}
      />
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(244,239,230,0.4) 1px, transparent 1px), linear-gradient(90deg, rgba(244,239,230,0.4) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-col justify-center gap-10 px-6 pb-16 pt-28 md:min-h-[100svh] md:flex-row md:items-center md:gap-8 md:px-10">
        <div className="max-w-xl">
          <p className="font-mono text-[11px] uppercase tracking-[0.28em] text-[#d4784a]">
            Kolkata · remote · open
          </p>
          <h1 className="mt-5 font-['Fraunces',serif] text-[46px] font-medium leading-[0.95] tracking-[-0.03em] sm:text-[64px] lg:text-[76px]">
            Products that
            <br />
            leave the bench.
          </h1>
          <p className="mt-6 max-w-md text-[17px] leading-relaxed text-[#c9c2b4]">
            Yasir Subhani builds the web app, the Flutter phone, and the API behind them.
            Six years shipping TypeScript, Next.js, and Android — including Pull SaaS and the RealtorOne broker app.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => scrollTo("projects")}
              className="rounded-full bg-[#f4efe6] px-5 py-3 text-sm font-semibold text-[#101411] transition hover:bg-white"
            >
              See recent work
            </button>
            <button
              type="button"
              onClick={() => scrollTo("contact")}
              className="rounded-full border border-[#f4efe6]/25 px-5 py-3 text-sm font-semibold text-[#f4efe6] transition hover:border-[#d4784a]"
            >
              Start a project
            </button>
            <button
              type="button"
              onClick={handleQuickDownloadResume}
              className="px-2 py-3 text-sm text-[#c9c2b4] underline-offset-4 hover:text-[#f4efe6] hover:underline"
            >
              Resume
            </button>
          </div>

          <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-[#f4efe6]/10 pt-6">
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f877a]">Now</dt>
              <dd className="mt-1 text-sm text-[#f4efe6]">Pull SaaS</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f877a]">Stack</dt>
              <dd className="mt-1 text-sm text-[#f4efe6]">Web + Flutter</dd>
            </div>
            <div>
              <dt className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#8f877a]">Reply</dt>
              <dd className="mt-1 text-sm text-[#f4efe6]">1 business day</dd>
            </div>
          </dl>
        </div>

        <DeviceBench still={Boolean(reduceMotion)} />
      </div>
    </section>
  );
};

const DeviceBench = ({ still }: { still: boolean }) => (
  <div className="relative mx-auto h-[420px] w-full max-w-[460px] shrink-0 [perspective:1400px] md:h-[480px]">
    <motion.div
      className="absolute left-0 top-10 w-[78%] [transform-style:preserve-3d]"
      style={{ transform: "rotateY(-16deg) rotateX(8deg)" }}
      animate={still ? undefined : { y: [0, -8, 0] }}
      transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="overflow-hidden rounded-xl border border-[#f4efe6]/15 bg-[#1a1f1c] shadow-[0_30px_80px_rgba(0,0,0,0.45)]">
        <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
          <span className="h-2 w-2 rounded-full bg-[#d4784a]" />
          <span className="h-2 w-2 rounded-full bg-[#8aa090]" />
          <span className="h-2 w-2 rounded-full bg-[#5a6a62]" />
          <span className="ml-2 font-mono text-[10px] text-[#8f877a]">realtorone.org</span>
        </div>
        <div className="grid grid-cols-[88px_1fr] min-h-[250px]">
          <div className="border-r border-white/10 p-3">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#d4784a]">Pipeline</p>
            <div className="mt-3 space-y-2">
              {["Leads", "Tours", "Offers"].map((item) => (
                <div key={item} className="rounded bg-white/5 px-2 py-1.5 text-[11px] text-[#f4efe6]">
                  {item}
                </div>
              ))}
            </div>
          </div>
          <div className="p-4">
            <p className="text-xs text-[#8f877a]">Active listings</p>
            <p className="mt-1 font-['Fraunces',serif] text-3xl text-[#f4efe6]">24</p>
            <div className="mt-4 space-y-2">
              {[72, 48, 88].map((width) => (
                <div key={width} className="h-2 rounded-full bg-white/10">
                  <div className="h-2 rounded-full bg-[#d4784a]" style={{ width: `${width}%` }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>

    <motion.div
      className="absolute bottom-2 right-2 w-[168px] sm:w-[190px] [transform-style:preserve-3d]"
      style={{ transform: "rotateY(18deg) rotateX(4deg)" }}
      animate={still ? undefined : { y: [0, 10, 0] }}
      transition={{ duration: 6.2, repeat: Infinity, ease: "easeInOut" }}
    >
      <div className="rounded-[28px] border border-[#f4efe6]/20 bg-[#0c0f0d] p-2 shadow-[0_24px_50px_rgba(0,0,0,0.5)]">
        <div className="overflow-hidden rounded-[22px] bg-[#171c19]">
          <div className="flex justify-center py-2">
            <span className="h-1 w-10 rounded-full bg-white/20" />
          </div>
          <div className="px-3 pb-4">
            <p className="font-mono text-[9px] uppercase tracking-widest text-[#d4784a]">Flutter</p>
            <p className="mt-1 font-['Fraunces',serif] text-lg leading-tight text-[#f4efe6]">Broker app</p>
            <div className="mt-3 space-y-2">
              {["New lead", "Site visit", "Follow up"].map((row) => (
                <div key={row} className="flex items-center justify-between rounded-lg bg-white/5 px-2 py-2 text-[11px]">
                  <span>{row}</span>
                  <span className="text-[#8aa090]">live</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  </div>
);

export default Hero;
