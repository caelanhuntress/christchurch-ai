import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import SiteHeader from "../../components/SiteHeader";
import PhotoLightboxGallery from "../../components/PhotoLightboxGallery";

const pageUrl = "https://christchurch-ai.com/past-events/december-ai-meetup-holiday-party-2026";
const meetupUrl = "https://www.meetup.com/christchurch-ai/events/317333987/";
const photoCollectionUrl = "https://www.dropbox.com/scl/fo/817hx19qjdtylhn3ovaui/AC1my7AIGa30XTMTAUtIE78?rlkey=o3pr3hho81frkdmwjsiths4nt&dl=0";
const imageBase = "/december-2026/";

export const metadata: Metadata = {
  title: "December AI Meetup – Holiday Party | Christchurch AI",
  description: "A recap of Christchurch AI's December 2026 holiday party, featuring four rapid-fire community AI demos, a Christmas raffle, networking, and event photos.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "December AI Meetup – Holiday Party | Christchurch AI",
    description: "Four local AI demos, Christmas prizes, networking, and festive community highlights from Christchurch AI's December 2026 meetup.",
    url: pageUrl,
    images: [`https://christchurch-ai.com${imageBase}chchai1226-header.jpg`],
  },
};

const schema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "December AI Meetup – Holiday Party",
  description: "Christchurch AI's December 2026 holiday party with four rapid-fire community AI demonstrations.",
  startDate: "2026-12-14T17:00:00+13:00",
  endDate: "2026-12-14T20:00:00+13:00",
  eventStatus: "https://schema.org/EventCompleted",
  eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
  isAccessibleForFree: true,
  image: `https://christchurch-ai.com${imageBase}chchai1226-header.jpg`,
  location: { "@type": "Place", name: "EPIC Innovation Centre", address: { "@type": "PostalAddress", streetAddress: "78-100 Manchester St", addressLocality: "Christchurch", addressRegion: "Canterbury", addressCountry: "NZ" } },
  organizer: { "@type": "Organization", name: "Christchurch Artificial Intelligence", url: "https://christchurch-ai.com" },
  performer: ["Dan Randow and Walter Logeman", "Ed Dijamco", "Bruno Ynoue", "Andrew Crump"].map((name) => ({ "@type": "Person", name })),
  url: pageUrl,
};

const gallery: [string, string][] = [
  ["chchai1226-talking-1.jpg", "Networking at EPIC Innovation"],
  ["chchai1226-food-1.jpg", "A festive spread of food and refreshments"],
  ["chchai1226-cmh-speaking-4.jpg", "The holiday party opening"],
  ["chchai1226-cmh-speaking-3.jpg", "The year-in-review and introductions"],
  ["chchai1226-audience-2.jpg", "A lively audience discussion"],
  ["chchai1226-audience-3.jpg", "Audience participation during the evening"],
  ["chchai1226-raffle-1.jpg", "Drawing the Christmas raffle"],
  ["chchai1226-raffle-2.jpg", "A moment from the Christmas raffle"],
  ["chchai1226-talking-2.jpg", "Connecting with attendees"],
  ["chchai1226-talking-4.jpg", "Good conversation and festive cheer"],
  ["chchai1226-talking-5.png", "Catching up with the Christchurch AI community"],
  ["chchai1226-cmh-speaking-1.jpg", "Closing announcements and thanks"],
];

const selfieGallery: [string, string][] = [
  ["chchai1226-anime-selfie-1.png", "AI cartoon selfie 1"],
  ["chchai1226-anime-selfie-2.png", "AI cartoon selfie 2"],
  ["chchai1226-anime-selfie-3.png", "AI cartoon selfie 3"],
  ["chchai1226-anime-selfie-4.png", "AI cartoon selfie 4"],
  ["chchai1226-anime-selfie-5.png", "AI cartoon selfie 5"],
  ["chchai1226-anime-selfie-6.png", "AI cartoon selfie 6"],
  ["chchai1226-anime-selfie-7.png", "AI cartoon selfie 7"],
  ["chchai1226-anime-selfie-8.png", "AI cartoon selfie 8"],
  ["chchai1226-anime-selfie-9.png", "AI cartoon selfie 9"],
];

const resourcePhotos: [string, string][] = [
  ["chchai1226-audience-1.jpg", "Christchurch AI meetup audience"],
  ["chchai1226-food-1.jpg", "Food and refreshments at the holiday party"],
  ["chchai1226-audience-2.jpg", "Christchurch AI meetup audience discussion"],
  ["chchai1226-food-2.jpg", "Food and refreshments at the holiday party"],
  ["chchai1226-audience-3.jpg", "Audience participation during the evening"],
];

function HoverDemoImage({ original, cartoon, alt }: { original: string; cartoon: string; alt: string }) {
  return <div className="group relative w-full h-[350px] overflow-hidden rounded-xl" aria-label="Hover to view the AI cartoon version">
    <Image src={`${imageBase}${original}`} alt={alt} fill sizes="(max-width: 768px) 100vw, 720px" className="object-cover transition-opacity duration-300 group-hover:opacity-0" />
    <Image src={`${imageBase}${cartoon}`} alt={`${alt} — AI cartoon version`} fill sizes="(max-width: 768px) 100vw, 720px" className="object-cover opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
  </div>;
}

export default function December2026PastEventPage() {
  return (
    <div className="min-h-screen" style={{ background: "var(--background)" }}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <SiteHeader />
      <article className="max-w-3xl mx-auto px-6 py-16">
        <div className="flex items-center gap-2 text-sm mb-8" style={{ color: "var(--text-muted)" }}>
          <Link href="/" className="hover:text-white transition-colors">Home</Link><span>/</span>
          <Link href="/past-events" className="hover:text-white transition-colors">Past Events</Link><span>/</span>
          <span style={{ color: "var(--foreground)" }}>December 2026</span>
        </div>

        <div className="text-xs font-semibold uppercase tracking-widest mb-3" style={{ color: "var(--accent)" }}>Christchurch AI Meetup · December 2026</div>
        <h1 className="text-4xl font-bold mb-4 leading-tight">December AI Meetup – Holiday Party</h1>
        <p className="text-lg mb-6" style={{ color: "var(--text-muted)" }}>Monday, 14 December 2026 · EPIC Innovation Centre, Christchurch</p>
        <div className="flex flex-wrap gap-3 mb-8 text-sm" style={{ color: "var(--text-muted)" }}>
          <span>🎄 <strong>Four community demos</strong> — rapid-fire AI projects</span><span>·</span><span>🎁 <strong>Christmas raffle</strong> — prizes and AI opportunities</span>
        </div>

        <div className="relative w-full rounded-2xl overflow-hidden mb-10 border" style={{ borderColor: "var(--border)", aspectRatio: "1.69 / 1" }}>
          <Image src={`${imageBase}chchai1226-header.jpg`} alt="Christchurch AI December 2026 holiday party at EPIC Innovation" fill className="object-cover" priority />
        </div>

        <section className="rounded-2xl border p-6 mb-10" style={{ borderColor: "var(--border)", background: "var(--muted)" }}>
          <div className="text-xs font-semibold uppercase tracking-widest mb-2" style={{ color: "var(--accent)" }}>Event resources</div>
          <a href="https://ai-coaching-academy.s3.amazonaws.com/slides/2026/chchai-1226.pdf" target="_blank" rel="noopener noreferrer" className="inline-block px-6 py-3 rounded-full font-semibold transition-opacity hover:opacity-90" style={{ background: "var(--accent)", color: "#ffffff" }}>Download the Slides →</a>
          <div className="mt-6 space-y-4">{resourcePhotos.map(([file, alt]) => <Image key={file} src={`${imageBase}${file}`} alt={alt} width={1200} height={800} className="w-full h-auto rounded-xl" />)}</div>
        </section>

        <section className="space-y-8 text-base leading-relaxed" style={{ color: "var(--text-muted)" }}>
          <p>What better way to wrap up another year of Christchurch AI than with a room full of local AI enthusiasts, four live demos, Christmas prizes, and plenty of good conversation?</p>
          <p>After looking back on the year’s events, we invited four local builders to share their latest AI projects in a series of rapid-fire demonstrations. Together, they showed just how much is being built with AI here in Canterbury.</p>

          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--muted)" }}><HoverDemoImage original="chchai1226-demo-dan-1.jpg" cartoon="chchai-demo-anime-1.png" alt="Dan Randow and Walter Logeman presenting their demo" /><div className="text-xs font-semibold uppercase tracking-widest mt-5 mb-2" style={{ color: "var(--accent)" }}>Demo 1 · Dan Randow and Walter Logeman</div><h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>When AI and Real Life Encounter Each Other</h2><p>Dan and Walter gave Christchurch AI the first public glimpse of an AI agent designed to facilitate conversations between couples. Drawing on Walter’s decades of psychotherapy experience, the project helps two people listen to one another and work through difficult conversations together. The demonstration prompted a lively discussion about human connection, bias, and where professional judgement remains essential.</p></div>
          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--muted)" }}><HoverDemoImage original="chchai1226-demo-ed.jpg" cartoon="chchai-demo-anime-2.png" alt="Ed Dijamco presenting his demo" /><div className="text-xs font-semibold uppercase tracking-widest mt-5 mb-2" style={{ color: "var(--accent)" }}>Demo 2 · Ed Dijamco</div><h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>Monday Morning, 10 Projects, One Priority List</h2><p>Ed shared how he applied PMI’s CPMAI framework to create an AI-powered morning triage that consolidates projects, emails, Jira notifications, Confluence updates, and a calendar into one ranked priority list. His read-only workflow keeps client-data guardrails and human decision-making in place: start with the problem, map the data before prompting, and improve the system one mistake at a time.</p></div>
          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--muted)" }}><HoverDemoImage original="chchai1226-demo-bruno.jpg" cartoon="chchai-demo-anime-3.png" alt="Bruno Ynoue presenting his demo" /><div className="text-xs font-semibold uppercase tracking-widest mt-5 mb-2" style={{ color: "var(--accent)" }}>Demo 3 · Bruno Ynoue</div><h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>AI Tools for the Factory Floor</h2><p>Bruno shared practical AI tools for factory operations: capturing skilled operators’ knowledge on camera, comparing it with machine manuals, and turning it into multilingual SOPs and assessments. One Gisborne project produced 50 SOPs in less than two weeks. He also demonstrated thermal-camera alerts, computer vision for quality control, shift handover reports, and an agent connected to production systems and WhatsApp.</p></div>
          <div className="rounded-2xl border p-6" style={{ borderColor: "var(--border)", background: "var(--muted)" }}><HoverDemoImage original="chchai1226-demo-andrew.jpg" cartoon="chchai-demo-anime-4.png" alt="Andrew Crump presenting his demo" /><div className="text-xs font-semibold uppercase tracking-widest mt-5 mb-2" style={{ color: "var(--accent)" }}>Demo 4 · Andrew Crump</div><h2 className="text-2xl font-bold mb-3" style={{ color: "var(--foreground)" }}>Training Multi-Lingual SWE Agents</h2><p>Andrew took us behind the scenes of SWE-smith, an open-source toolkit that generates synthetic training data for software engineering agents. He demonstrated extending the toolkit beyond Python to Go with Tree-sitter and Docker, showing how coding agents can learn to solve reproducible problems across more programming languages.</p></div>

          <div><h2 className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Christmas raffle prizes</h2><ul className="space-y-2"><li>Three Christchurch AI coffee mugs</li><li>Two Christchurch AI stickers</li><li><em>Marketing Yourself</em> by Caelan Huntress</li><li><a href="https://aiagentagency.co.nz/ai-agent-assessment/" target="_blank" rel="noopener noreferrer" className="underline">One AI Agent Assessment, worth $1,000</a></li><li><a href="https://join.ai-coaching.academy/ai-agent-accelerator/" target="_blank" rel="noopener noreferrer" className="underline">A complimentary full-day AI Agent Accelerator admission</a></li></ul></div>
          <p>Thank you to everyone who joined us for the demos, networking, food, drinks, and festivities — and to our sponsor, the <a href="https://ai-coaching.academy/" target="_blank" rel="noopener noreferrer" className="underline">AI Coaching Academy</a>.</p>
        </section>

        <section className="mt-12" aria-labelledby="gallery-heading"><h2 id="gallery-heading" className="text-2xl font-bold mb-4" style={{ color: "var(--foreground)" }}>Event photo gallery</h2><PhotoLightboxGallery photos={gallery} imageBase={imageBase} /><h3 className="text-xl font-bold mt-10 mb-4" style={{ color: "var(--foreground)" }}>AI cartoon selfies</h3><p className="mb-4" style={{ color: "var(--text-muted)" }}>After every selfie I asked, &apos;What was your favourite cartoon when you were a kid?&apos; and we used the style they named.</p><PhotoLightboxGallery photos={selfieGallery} imageBase={imageBase} variant="portrait" /><div className="mt-8 text-center"><a href="https://www.meetup.com/christchurch-ai/events/317444522/" target="_blank" rel="noopener noreferrer" className="inline-block rounded-full px-6 py-3 font-semibold transition-opacity hover:opacity-90" style={{ background: "var(--accent)", color: "#ffffff" }}>RSVP for the January Meetup →</a></div></section>

        <div className="mt-12 pt-8 border-t" style={{ borderColor: "var(--border)" }}><p className="font-semibold mb-3" style={{ color: "var(--foreground)" }}>More from Christchurch AI</p><ul className="space-y-2 text-sm" style={{ color: "var(--text-muted)" }}><li><a href={meetupUrl} target="_blank" rel="noopener noreferrer" className="underline">View the original Meetup event listing →</a></li><li><Link href="/past-events" className="underline">Browse all past events</Link></li></ul></div>
      </article>
    </div>
  );
}
