import Hero from "@/components/Hero";
import Work from "@/components/Work";
import About from "@/components/About";
import Contact from "@/components/Contact";
import Marquee from "@/components/Marquee";

export default function Home() {
  return (
    <>
      <Hero />
      <main>
        <Work />
        <Marquee
          className="display border-y border-fg/10 bg-night py-[3vw] text-[clamp(3rem,9vw,9rem)] text-fg"
          items={["C++", "Machine learning", "Python", "JavaScript", "DSA", "MySQL"]}
        />
        <About />
      </main>
      <Contact />
    </>
  );
}
