import { ABOUT } from "../../constants";

export const About = () => {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="relative scroll-mt-16 overflow-hidden py-20 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.10),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(244,114,182,0.10),transparent_38%)]"
      />

      <div className="relative mx-auto grid w-[92%] max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <h2
            id="about-heading"
            className="text-[1.75rem] leading-[1.15] font-bold tracking-tight text-white sm:text-[2.25rem] lg:text-[2.75rem]"
          >
            {ABOUT.heading}
          </h2>

          <p className="mt-3 text-lg font-medium text-cyan-200 sm:text-xl">{ABOUT.tagline}</p>

          <div className="mt-5 space-y-4">
            {ABOUT.paragraphs.map(text => (
              <p key={text} className="text-[0.9375rem] leading-[1.8] text-slate-300 sm:text-base">
                {text}
              </p>
            ))}
          </div>

          <ul aria-label="Our product range" className="mt-6 flex flex-wrap gap-2">
            {ABOUT.fabrics.map(item => (
              <li
                key={item}
                className="rounded-full border border-cyan-300/20 bg-cyan-400/10 px-3 py-1 text-xs font-medium text-cyan-200"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>

        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {ABOUT.highlights.map(({ icon: Icon, title, description }) => (
            <li
              key={title}
              className="group relative overflow-hidden rounded-3xl border border-white/10 bg-white/8 p-5 shadow-2xl shadow-black/20 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:bg-white/12"
            >
              <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(34,211,238,0.12),transparent_40%)]" />

              <article className="relative">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl border border-white/10 bg-white/10">
                  <Icon aria-hidden="true" className="h-5 w-5 text-cyan-300" />
                </div>

                <h3 className="text-base font-semibold text-white">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
              </article>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
};
