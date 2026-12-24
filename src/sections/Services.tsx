
const services = [
  {
    number: '01',
    title: 'UI/UX & Product Design',
    description:
      'Turning ideas into intuitive digital products through structured user flows, thoughtful interfaces and interactive prototypes.',
    tags: ['User Flows', 'Wireframing', 'Prototyping'],
    icon: 'design',
    theme: {
      card: 'from-violet-500/[0.16] via-violet-500/[0.06] to-transparent',
      icon: 'border-violet-300/25 bg-violet-400/15 text-violet-200',
      glow: 'bg-violet-400/20',
      accent: 'from-violet-400 to-purple-300',
      number: 'text-violet-200/60',
    },
  },
  {
    number: '02',
    title: 'Graphic & Visual Design',
    description:
      'Creating cohesive visual identities and engaging communication materials that give brands a clear and distinctive presence.',
    tags: ['Visual Identity', 'Branding', 'Social Media'],
    icon: 'graphic',
    theme: {
      card: 'from-fuchsia-500/[0.16] via-pink-500/[0.06] to-transparent',
      icon: 'border-fuchsia-300/25 bg-fuchsia-400/15 text-fuchsia-200',
      glow: 'bg-fuchsia-400/20',
      accent: 'from-fuchsia-400 to-pink-300',
      number: 'text-fuchsia-200/60',
    },
  },
  {
    number: '03',
    title: 'Quality Assurance (QA)',
    description:
      'Testing web and mobile experiences, validating API integrations and identifying issues to ensure reliable product quality.',
    tags: ['Functional Testing', 'API Testing', 'Bug Reporting'],
    icon: 'qa',
    theme: {
      card: 'from-blue-500/[0.16] via-indigo-500/[0.06] to-transparent',
      icon: 'border-blue-300/25 bg-blue-400/15 text-blue-200',
      glow: 'bg-blue-400/20',
      accent: 'from-blue-400 to-indigo-300',
      number: 'text-blue-200/60',
    },
  },
]

function ServiceIcon({ type }: { type: string }) {
  if (type === 'design') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-6 w-6">
        <rect x="5" y="7" width="38" height="28" rx="4" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 15h17M12 21h10M12 27h24M18 40h12M24 35v5" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
        <circle cx="35" cy="15" r="3" stroke="currentColor" strokeWidth="1.6" />
      </svg>
    )
  }

  if (type === 'graphic') {
    return (
      <svg viewBox="0 0 48 48" fill="none" className="h-6 w-6">
        <path d="M24 5 28 17 40 21 28 25 24 37 20 25 8 21 20 17 24 5Z" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
        <path d="m36 31 2 5 5 2-5 2-2 5-2-5-5-2 5-2 2-5ZM10 7l1.5 3.5L15 12l-3.5 1.5L10 17l-1.5-3.5L5 12l3.5-1.5L10 7Z" stroke="currentColor" strokeWidth="1.5" strokeLinejoin="round" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 48 48" fill="none" className="h-6 w-6">
      <rect x="5" y="7" width="38" height="29" rx="4" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12 15h24M12 21h10M12 27h15" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
      <path d="m30 28 4 4 8-9" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M18 42h12" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  )
}

export default function Services() {
  return (
    <section
      id="services"
      className="relative bg-transparent px-6 pb-16 pt-5 text-white sm:px-10 lg:px-14"
    >
      <div className="mx-auto max-w-[1440px]">

        {/* SECTION HEADER */}
        <div className="mb-10 max-w-2xl">
          <p className="text-[11px] font-semibold uppercase tracking-[0.24em] text-violet-300">
            What I do
          </p>

          <h2 className="mt-3 text-3xl font-semibold tracking-[-0.045em] text-white md:text-4xl">
            Services
          </h2>

          <div className="mt-4 h-[3px] w-14 rounded-full bg-violet-400" />

          <p className="mt-5 max-w-xl text-sm leading-7 text-white/60 md:text-base">
            Bringing together product thinking, visual creativity and quality
            assurance to build better digital experiences.
          </p>
        </div>

        {/* SERVICE CARDS */}
        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.number}
              className={`group relative flex min-h-[320px] flex-col overflow-hidden rounded-[22px] border border-white/[0.10] bg-[#17142D]/70 bg-gradient-to-br ${service.theme.card} p-6 backdrop-blur-md transition-all duration-500 hover:-translate-y-1 hover:border-white/20 md:p-7`}
            >
              {/* COLORED GLOW */}
              <div
                className={`pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full blur-3xl opacity-70 transition-all duration-500 group-hover:scale-125 group-hover:opacity-100 ${service.theme.glow}`}
              />

              {/* SUBTLE DECORATIVE CIRCLE */}
              <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full border border-white/[0.08] transition-transform duration-700 group-hover:scale-110" />

              {/* TOP ACCENT */}
              <div className="absolute left-7 right-7 top-0 h-px bg-gradient-to-r from-transparent via-white/30 to-transparent opacity-50" />

              {/* CARD TOP */}
              <div className="relative flex items-center justify-between">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl border transition-all duration-300 group-hover:scale-105 ${service.theme.icon}`}
                >
                  <ServiceIcon type={service.icon} />
                </div>

                <span className={`text-[11px] font-semibold tracking-[0.16em] ${service.theme.number}`}>
                  {service.number}
                </span>
              </div>

              {/* CARD CONTENT */}
              <div className="relative mt-8">
                <h3 className="text-xl font-semibold tracking-[-0.035em] text-white md:text-[1.35rem]">
                  {service.title}
                </h3>

                <p className="mt-3 max-w-[360px] text-[13px] leading-[1.9] text-white/55 transition-colors duration-300 group-hover:text-white/75">
                  {service.description}
                </p>
              </div>

              {/* SKILL TAGS */}
              <div className="relative mt-auto flex flex-wrap gap-2 pt-8">
                {service.tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-white/[0.10] bg-white/[0.045] px-3 py-1.5 text-[10px] font-medium tracking-wide text-white/65 transition-all duration-300 group-hover:border-white/20 group-hover:bg-white/[0.07] group-hover:text-white/90"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              {/* BOTTOM COLOR ACCENT */}
              <div
                className={`absolute bottom-0 left-7 h-[2px] w-0 bg-gradient-to-r ${service.theme.accent} transition-all duration-500 group-hover:w-20`}
              />
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
