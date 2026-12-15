import type { Metadata } from "next";
import fs from "node:fs";
import path from "node:path";

const pageUrl =
  "https://christchurch-ai.com/past-events/december-ai-meetup-holiday-party-2026";

export const metadata: Metadata = {
  title: "December AI Meetup – Holiday Party | Christchurch AI",
  description:
    "A recap of Christchurch AI's December 2026 holiday party, featuring four rapid-fire community AI demos, a Christmas raffle, networking, and event photos.",
  alternates: { canonical: pageUrl },
  openGraph: {
    title: "December AI Meetup – Holiday Party | Christchurch AI",
    description:
      "Four local AI demos, Christmas prizes, networking, and festive community highlights from Christchurch AI's December 2026 meetup.",
    url: pageUrl,
  },
};

function loadRecap() {
  const source = fs.readFileSync(
    path.join(
      process.cwd(),
      "public/recaps/december-ai-meetup-holiday-party-2026.html",
    ),
    "utf8",
  );
  const styles = source.match(/<style>([\s\S]*?)<\/style>/i)?.[1] ?? "";
  const body = source.match(/<body>([\s\S]*?)<\/body>/i)?.[1] ?? source;
  return { styles, body };
}

export default function December2026PastEventPage() {
  const recap = loadRecap();

  return (
    <>
      <style dangerouslySetInnerHTML={{ __html: recap.styles }} />
      <div dangerouslySetInnerHTML={{ __html: recap.body }} />
    </>
  );
}
