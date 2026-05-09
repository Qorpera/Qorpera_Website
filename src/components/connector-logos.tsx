/* Small logo marks for connectors that appear in use-case walkthroughs.
   We fetch the real favicon from each provider via Google's public favicon
   service — crisp, recognisable, no brand-reconstruction needed. */

type MarkProps = { size?: number };

const TILE =
  "rounded-[6px] shrink-0 flex items-center justify-center overflow-hidden bg-white";

function FaviconTile({
  domain,
  size = 28,
  alt,
}: {
  domain: string;
  size?: number;
  alt: string;
}) {
  const px = Math.max(64, Math.round(size * 2));
  const src = `https://www.google.com/s2/favicons?domain=${domain}&sz=${px}`;
  return (
    /* eslint-disable-next-line @next/next/no-img-element */
    <img
      src={src}
      alt={alt}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className="shrink-0"
      style={{ width: size, height: size, objectFit: "contain" }}
    />
  );
}

function LetterTile({ letter, size = 28 }: { letter: string; size?: number }) {
  return (
    <span
      className={TILE}
      style={{ width: size, height: size, background: "#0f1117" }}
    >
      <span
        className="font-sans font-bold text-white"
        style={{ fontSize: size * 0.5, lineHeight: 1 }}
      >
        {letter}
      </span>
    </span>
  );
}

/* Name → domain lookup — matches Danish and English connector names. */
const DOMAIN_MAP: Array<{ match: RegExp; domain: string; alt: string }> = [
  { match: /^stripe$/i, domain: "stripe.com", alt: "Stripe" },
  { match: /^gmail$/i, domain: "mail.google.com", alt: "Gmail" },
  { match: /^hubspot$/i, domain: "hubspot.com", alt: "HubSpot" },
  { match: /^slack$/i, domain: "slack.com", alt: "Slack" },
  { match: /e[-\s]?conomic/i, domain: "e-conomic.dk", alt: "e-conomic" },
  { match: /^(kalender|calendar|google calendar)$/i, domain: "calendar.google.com", alt: "Google Calendar" },
  { match: /(google )?drive/i, domain: "drive.google.com", alt: "Google Drive" },
  { match: /(google )?sheets?/i, domain: "sheets.google.com", alt: "Google Sheets" },
  { match: /(google )?docs?/i, domain: "docs.google.com", alt: "Google Docs" },
  { match: /^jira$/i, domain: "atlassian.com", alt: "Jira" },
  { match: /bamboo/i, domain: "bamboohr.com", alt: "BambooHR" },
  { match: /google ads/i, domain: "ads.google.com", alt: "Google Ads" },
  { match: /ahrefs/i, domain: "ahrefs.com", alt: "Ahrefs" },
  { match: /search console/i, domain: "search.google.com", alt: "Google Search Console" },
  { match: /linkedin/i, domain: "linkedin.com", alt: "LinkedIn" },
  { match: /microsoft|outlook/i, domain: "outlook.com", alt: "Outlook" },
  { match: /notion/i, domain: "notion.so", alt: "Notion" },
  { match: /asana/i, domain: "asana.com", alt: "Asana" },
  { match: /trello/i, domain: "trello.com", alt: "Trello" },
  { match: /salesforce/i, domain: "salesforce.com", alt: "Salesforce" },
  { match: /qorpera/i, domain: "qorpera.com", alt: "Qorpera" },
];

export function ConnectorMark({
  name,
  size = 28,
}: {
  name: string;
  size?: number;
}) {
  const hit = DOMAIN_MAP.find((m) => m.match.test(name));
  if (hit) return <FaviconTile domain={hit.domain} alt={hit.alt} size={size} />;
  return (
    <LetterTile
      letter={name.trim().charAt(0).toUpperCase() || "•"}
      size={size}
    />
  );
}
