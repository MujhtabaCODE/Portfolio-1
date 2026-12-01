import { education, profile, recognition, stack } from "@/lib/data";
import Placeholder from "./Placeholder";
import ScrollText from "./ScrollText";

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="bg-night text-fg px-5 py-24 md:px-10 md:py-36">
      <div className="grid gap-14 md:grid-cols-12 md:gap-10">
        <div className="md:col-span-4">
          <h2 id="about-title" className="text-[15px] font-medium">
            About
          </h2>
          <Placeholder
            src={profile.portrait}
            alt="Syed at work"
            hint="/public/me.jpg"
            className="mt-6 aspect-[4/5] max-w-sm rounded-[18px] bg-fg/5 text-fg"
            sizes="(min-width: 768px) 30vw, 100vw"
          />
        </div>

        <div className="md:col-span-8">
          <ScrollText
            className="max-w-[24ch] text-[clamp(2rem,4.2vw,4.25rem)] font-medium leading-[1.04] tracking-[-0.03em] [font-variation-settings:'opsz'_96]"
            text="CS undergrad in Jaipur, looking for an entry-level software engineering role where efficient code and a good team both matter."
          />

          <div className="mt-14 grid max-w-3xl gap-10 text-lg leading-relaxed md:grid-cols-2">
            <p>
              My base is data structures and algorithms in C++. On top of that I
              build web apps in HTML, CSS and JavaScript, and I&apos;m training
              machine learning models in Python to catch financial fraud.
            </p>
            <p>
              I&apos;m doing my {education.degree} at {education.school} (
              {education.years.replace(" to ", "–")}) with a CGPA of {education.cgpa}.
              I also sit on the university&apos;s Student Council, a seat that took
              three rounds of interviews.
            </p>
          </div>
        </div>
      </div>

      {/* Stack */}
      <div className="mt-28 grid gap-10 md:grid-cols-12">
        <h3 className="text-[15px] font-medium md:col-span-4">What I work with</h3>
        <dl className="divide-y divide-fg/15 border-y border-fg/15 md:col-span-8">
          {stack.map((g) => (
            <div key={g.group} className="grid gap-2 py-5 md:grid-cols-[10rem_1fr] md:gap-6">
              <dt className="text-[15px] text-fg/60">{g.group}</dt>
              <dd className="text-xl leading-snug md:text-2xl">{g.items.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </div>

      {/* Recognition */}
      <div className="mt-28 grid gap-10 md:grid-cols-12">
        <h3 className="text-[15px] font-medium md:col-span-4">Recognition</h3>
        <ul className="md:col-span-8">
          {recognition.map((r) => (
            <li
              key={r.title}
              className="flex flex-col justify-between gap-1 border-b border-fg/15 py-6 first:border-t md:flex-row md:items-baseline"
            >
              <span className="text-[clamp(1.75rem,3.2vw,3rem)] font-semibold leading-none tracking-[-0.03em] [font-variation-settings:'opsz'_96]">
                {r.title}
              </span>
              <span className="text-lg text-fg/70">{r.detail}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
