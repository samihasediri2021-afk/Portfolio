
import heroPhoto from '../assets/samiha.png'

const expertise = [
  'UI/UX Designer',
  'Graphic Designer',
  'QA',
]

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-transparent px-6 pb-4 pt-12 text-white sm:px-10 sm:pt-14 lg:px-14"
    >
      <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:gap-8">

        {/* LEFT CONTENT */}
        <div className="relative z-10 flex w-full flex-col items-start justify-center pt-8 pb-6 lg:pt-12 lg:pb-0">

          {/* INTRO BADGE */}
          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-violet-300/20 bg-violet-400/[0.08] px-3 py-1.5 backdrop-blur-md">
            <span className="h-1 w-1 rounded-full bg-violet-400 shadow-[0_0_7px_rgba(167,139,250,0.8)]" />
            <span className="text-[8px] font-semibold uppercase tracking-[0.16em] text-violet-200">
              UI/UX · Graphic Design · QA
            </span>
          </div>

          {/* HEADLINE */}
          <h1 className="max-w-[680px] font-['Plus_Jakarta_Sans'] text-[clamp(2.6rem,4.5vw,4rem)] font-bold leading-[1.12] tracking-[-0.045em] text-white">
            Turning complex ideas
            <span className="mt-0 block font-bold not-italic text-violet-300">
              into intuitive products.
            </span>
          </h1>

          {/* DESCRIPTION */}
          <p className="mt-1 max-w-[520px] text-[14px] leading-[1.8] text-white/65 sm:text-[15px]">
            I design meaningful digital experiences by combining
            user-centered thinking, visual creativity and a strong
            attention to quality.
          </p>

          {/* BUTTONS */}
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <a
              href="#work"
              className="group inline-flex items-center gap-3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500 px-5 py-3 text-[13px] font-semibold text-white shadow-[0_6px_22px_rgba(139,92,246,0.22)] transition-all duration-300 hover:-translate-y-0.5 hover:shadow-[0_8px_26px_rgba(139,92,246,0.35)]"
            >
              <span>Explore my work</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/25 bg-white/15 transition-transform duration-300 group-hover:rotate-45">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M7 17 17 7" />
                  <path d="M7 7h10v10" />
                </svg>
              </span>
            </a>

            <a
              href="#contact"
              className="group inline-flex items-center gap-3 rounded-full border border-white/20 bg-white/[0.04] px-5 py-3 text-[13px] font-semibold text-white/90 backdrop-blur-xl transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300/50 hover:bg-violet-500/10"
            >
              <span>Let's collaborate</span>
              <span className="flex h-6 w-6 items-center justify-center rounded-full border border-white/15 bg-white/[0.06] transition-colors duration-300 group-hover:border-violet-300/40 group-hover:bg-violet-400/20">
                <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="3" y="5" width="18" height="14" rx="2" />
                  <path d="m3 7 9 6 9-6" />
                </svg>
              </span>
            </a>
          </div>

          {/* EXPERTISE */}
          <div className="mt-7 w-full max-w-[560px]">
            <p className="mb-3 text-[9px] font-semibold uppercase tracking-[0.22em] text-white/45">
              Areas of expertise
            </p>

            <div className="flex flex-wrap items-center gap-2">
              {expertise.map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-white/15 bg-white/[0.045] px-3.5 py-1.5 text-[11px] font-medium tracking-wide text-white/75 transition-all duration-300 hover:border-violet-300/40 hover:bg-violet-500/10 hover:text-violet-200"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* RIGHT VISUAL — PORTRAIT */}
        <div className="relative mx-auto flex min-h-[380px] w-full max-w-[560px] items-center justify-center sm:min-h-[420px] lg:min-h-[440px]">
          {/* SOFT GLOW */}
          <div className="pointer-events-none absolute left-1/2 top-[60%] h-[320px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-violet-500/20 blur-[100px] sm:h-[430px] sm:w-[430px]" />

          {/* OUTER CIRCLE */}
          <div className="pointer-events-none absolute left-1/2 top-[60%] aspect-square w-[min(85vw,490px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/20" />

          {/* INNER CIRCLE */}
          <div className="pointer-events-none absolute left-1/2 top-[60%] aspect-square w-[min(72vw,410px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/10" />

          {/* PORTRAIT FRAME */}
          <div className="pointer-events-none absolute left-1/2 top-[60%] aspect-square w-[min(65vw,370px)] -translate-x-1/2 -translate-y-1/2 rounded-full border border-violet-300/20 bg-violet-500/[0.04] shadow-[0_0_60px_rgba(139,92,246,0.10)]" />

          {/* PHOTO */}
          <div className="relative z-10 w-[min(78vw,440px)] translate-y-6 lg:translate-y-10">
            <img
              src={heroPhoto}
              alt="Portrait of Samiha Sediri"
              fetchPriority="high"
              className="block h-auto w-full object-contain drop-shadow-[0_25px_45px_rgba(0,0,0,0.35)]"
            />
          </div>

          {/* TOP LABEL */}
          <div className="absolute right-[2%] top-[12%] z-20 hidden sm:block">
            <div className="flex items-center gap-2 rounded-full border border-white/15 bg-[#171528]/70 px-4 py-2.5 shadow-xl backdrop-blur-xl">
              <span className="h-1.5 w-1.5 rounded-full bg-violet-300" />
              <span className="text-[10px] tracking-wide text-white/75">
                Creative mind · Detail driven
              </span>
            </div>
          </div>

          {/* BOTTOM SIGNATURE */}
          <div className="absolute bottom-[12%] left-[1%] z-20 hidden rounded-xl border border-white/10 bg-[#171528]/75 px-5 py-4 shadow-xl backdrop-blur-xl sm:block">
            <p className="text-[9px] uppercase tracking-[0.2em] text-violet-300">
              My philosophy
            </p>
            <p className="mt-1 font-serif text-lg text-white">
              Design with purpose
            </p>
          </div>

          {/* DECORATIVE DETAILS */}
          <span className="pointer-events-none absolute left-[9%] top-[22%] h-2 w-2 rounded-full bg-violet-300/70 shadow-[0_0_15px_rgba(196,181,253,0.8)]" />

          <span className="pointer-events-none absolute bottom-[21%] right-[9%] h-1.5 w-1.5 rounded-full bg-fuchsia-300/70 shadow-[0_0_15px_rgba(232,121,249,0.7)]" />
        </div>
      </div>
    </section>
  )
}
