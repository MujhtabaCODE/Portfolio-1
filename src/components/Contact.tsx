import { profile } from "@/lib/data";
import LocalTime from "./LocalTime";
import CopyEmail from "./CopyEmail";

export default function Contact() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative overflow-hidden border-t border-fg/10 bg-night text-fg">
      <div className="px-5 pt-24 md:px-10 md:pt-36">
        <h2 id="contact-title" className="text-[15px] font-medium text-fg/55">
          Contact
        </h2>
        <a
          href={`mailto:${profile.email}`}
          data-cursor="Email me"
          className="display group mt-6 block text-[clamp(3.5rem,13vw,15rem)] text-fg transition-colors hover:text-accent"
        >
          Say hello
        </a>

        <div className="mt-12 grid gap-10 md:grid-cols-3">
          <div>
            <p className="text-[15px] text-fg/60">Email</p>
            <CopyEmail email={profile.email} />
          </div>
          <div>
            <p className="text-[15px] text-fg/60">Elsewhere</p>
            <ul className="mt-2 space-y-1 text-xl">
              <li>
                <a className="link" href={profile.github} target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              {profile.linkedin && (
                <li>
                  <a className="link" href={profile.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                </li>
              )}
              {profile.resume && (
                <li>
                  <a className="link" href={profile.resume} target="_blank" rel="noreferrer">
                    Résumé (PDF)
                  </a>
                </li>
              )}
            </ul>
          </div>
          <div>
            <p className="text-[15px] text-fg/60">Based in</p>
            <p className="mt-2 text-xl">
              {profile.location}
              <span className="block text-fg/60">
                <LocalTime />
              </span>
            </p>
          </div>
        </div>
      </div>

      <div className="mt-24 flex flex-col justify-between gap-2 border-t border-fg/15 px-5 py-6 text-sm text-fg/50 md:flex-row md:px-10">
        <p>© 2026 {profile.name}</p>
        <p>Built with Next.js, Tailwind CSS and Motion</p>
      </div>
    </footer>
  );
}
