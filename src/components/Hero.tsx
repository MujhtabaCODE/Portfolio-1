import KineticName from "./KineticName";
import Placeholder from "./Placeholder";
import LocalTime from "./LocalTime";
import ShaderBackground from "./ShaderBackground";
import Magnetic from "./Magnetic";
import { profile } from "@/lib/data";

export default function Hero() {
  return (
    <header className="relative isolate flex min-h-[100svh] flex-col overflow-hidden bg-night text-fg">
      {/* Background: your own video if set in data.ts, otherwise the live shader */}
      <div aria-hidden className="fade-in absolute inset-0 -z-10" style={{ animationDelay: "200ms", animationDuration: "2.4s" }}>
        {profile.heroVideo ? (
          <video
            className="h-full w-full object-cover opacity-60"
            src={profile.heroVideo}
            autoPlay
            muted
            loop
            playsInline
          />
        ) : (
          <ShaderBackground />
        )}
        <div className="absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-night to-transparent" />
      </div>

      <nav
        aria-label="Primary"
        className="fade-in flex items-center justify-between gap-6 px-5 pt-5 text-[15px] md:px-10 md:pt-7"
        style={{ animationDelay: "700ms" }}
      >
        <a href="#top" className="font-semibold">
          {profile.name}
        </a>
        <p className="hidden items-center gap-2 md:flex">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex size-2 rounded-full bg-accent" />
          </span>
          {profile.location}, <LocalTime />
        </p>
        <ul className="flex gap-5 md:gap-8">
          <li><a className="link" href="#work">Work</a></li>
          <li><a className="link" href="#about">About</a></li>
          <li><a className="link" href="#contact">Contact</a></li>
        </ul>
      </nav>

      <div id="top" className="relative flex flex-1 flex-col justify-center px-3 md:px-6">
        <KineticName
          lines={[profile.first, profile.last]}
          className="text-fg text-[19vw] md:text-[18.5vw]"
        />

        {/* Portrait card */}
        <div
          className="fade-in absolute right-[5vw] top-[12%] hidden w-[12vw] min-w-32 rotate-[4deg] md:block"
          style={{ animationDelay: "1100ms" }}
          data-cursor="Hi!"
        >
          <div className="rounded-sm bg-surface/80 p-2 pb-8 ring-1 ring-fg/10 backdrop-blur-md shadow-[0_40px_80px_-20px_rgba(0,0,0,.7)]">
            <Placeholder
              src={profile.portrait}
              alt="Portrait of Syed"
              hint="/public/me.jpg"
              className="aspect-[4/5] bg-fg/5 text-fg"
              sizes="15vw"
              priority
            />
          </div>
        </div>
      </div>

      <div
        className="fade-in grid gap-8 px-5 pb-8 md:grid-cols-[1fr_auto] md:items-end md:px-10 md:pb-10"
        style={{ animationDelay: "900ms" }}
      >
        <p className="max-w-[34ch] text-xl leading-snug md:text-[1.7rem] md:leading-[1.2]">
          Computer science student who writes C++ for the algorithms, Python
          for the models and JavaScript for the parts people click.
        </p>
        <Magnetic>
          <a
            href="#work"
            className="group inline-flex items-center gap-3 self-end text-[15px] font-medium"
          >
            <span className="grid size-14 place-items-center rounded-full border border-fg/25 backdrop-blur-md transition-colors group-hover:border-accent group-hover:bg-accent group-hover:text-night">
              <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden>
                <path d="M7 1v12M1.5 7.5 7 13l5.5-5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
              </svg>
            </span>
            See the work
          </a>
        </Magnetic>
      </div>
    </header>
  );
}
