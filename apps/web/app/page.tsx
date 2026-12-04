import Image from "next/image";
import Link from "next/link";
import { SectionHead, SiteFrame } from "./_components/site-frame";
import { JsonLd, personJsonLd, profilePageJsonLd, websiteJsonLd } from "./seo";

const description = "Błażej Pajor designs and builds backend and AI systems powered by large language models, mostly in Go.";

export default function HomePage() {
  return (
    <SiteFrame>
      <JsonLd data={[personJsonLd(), websiteJsonLd(), profilePageJsonLd("/", "Błażej Pajor - Software Engineer", description)]} />
      <section className="home-hero">
        <div>
          <div className="who mono">Kraków, Poland</div>
          <h1>Błażej Pajor</h1>
          <p className="home-role">Software engineer · Backend &amp; AI systems</p>
          <p className="lede">I design and build systems powered by large language models, mostly in Go.</p>
          <div className="inline-links">
            <Link className="btn" href="/projects">See my projects →</Link>
            <Link className="textlink contact-cta" href="/contact">Contact me</Link>
          </div>
        </div>
        <aside className="current-work" aria-label="Current work">
          <Image src="/images/portfolio-portrait.jpg" width={480} height={480} sizes="(max-width: 620px) 92px, 250px" alt="Błażej Pajor" preload />
          <div><span className="mono eyebrow">CURRENTLY</span><h2>WP Engine</h2><p>LLM system architecture and agent orchestration.</p></div>
        </aside>
      </section>
      <section aria-labelledby="featured-note">
        <SectionHead title="From my notes" id="featured-note" link={<Link className="textlink" href="/blog">All writing →</Link>} />
        <article className="note-spot">
          <div>
            <h3><Link href="/blog/mcp-as-a-portfolio-interface">MCP as a portfolio interface for AI agents →</Link></h3>
            <p>Why I keep the tools that read public content separate from the ones that can publish it.</p>
          </div>
          <span className="mono">ENGINEERING NOTE · 3 MIN</span>
        </article>
      </section>
      <section aria-labelledby="personal-projects">
        <SectionHead title="Personal projects" id="personal-projects" link={<Link className="textlink" href="/projects">Project index →</Link>} />
        <div className="home-selected"><article className="project">
          <h3><Link href="/projects/pay-management-system">Payment Management System →</Link></h3>
          <p>An interface for reviewing employee pay, attendance and deductions.</p>
        </article></div>
      </section>
    </SiteFrame>
  );
}
