import React from "react";
import Link from "next/link";
import { BookOpen, ExternalLink } from "lucide-react";

type GuideLink = {
  href: string;
  label: string;
};

type TravelGuidesProps = {
  /** Tour title, slug, overview and itinerary text, used to pick relevant guides. */
  searchText: string;
  label: string;
};

// Blog guides shown when the tour mentions a place (checked in order).
const PLACE_GUIDES: { keywords: RegExp; guides: GuideLink[] }[] = [
  {
    keywords: /merzouga|erg chebbi|sahara/i,
    guides: [
      { href: "/blog/merzouga-desert-guide-sahara-experiences", label: "Merzouga desert guide" },
      { href: "/blog/camel-trekking-in-morocco-merzouga-zagora-what-to-expect", label: "Camel trekking in Morocco" },
      { href: "/blog/sahara-at-night-a-magical-moroccan-desert-experience", label: "The Sahara at night" },
    ],
  },
  {
    keywords: /zagora|merzouga/i,
    guides: [
      { href: "/blog/camel-trekking-in-morocco-merzouga-zagora-what-to-expect", label: "Camel trekking in Morocco" },
      { href: "/blog/merzouga-vs-zagora-which-desert-tour-from-marrakech", label: "Merzouga vs Zagora: which desert to choose" },
    ],
  },
  {
    keywords: /ait[ -]?ben[ -]?haddou|ouarzazate/i,
    guides: [
      { href: "/blog/ait-benhaddou-history-filming-locations-how-to-visit", label: "Ait Benhaddou guide" },
    ],
  },
  {
    keywords: /ouarzazate/i,
    guides: [
      { href: "/blog/ouarzazate-things-to-do-hollywood-of-africa", label: "Things to do in Ouarzazate" },
    ],
  },
  {
    keywords: /todra|todgha|dades/i,
    guides: [
      { href: "/blog/todra-gorge-dades-valley-what-to-see-how-to-visit", label: "Todra Gorge & Dades Valley guide" },
    ],
  },
  {
    keywords: /\bfes\b|\bfez\b/i,
    guides: [
      { href: "/blog/things-to-do-in-fes-best-attractions-places-to-visit", label: "Things to do in Fes" },
    ],
  },
  {
    keywords: /volubilis|meknes/i,
    guides: [
      { href: "/blog/volubilis-morocco-roman-ruins-history-how-to-visit", label: "Volubilis Roman ruins guide" },
    ],
  },
  {
    keywords: /chefchaouen/i,
    guides: [
      { href: "/blog/blue-town-morocco-why-chefchaouen-is-blue-things-to-do", label: "Chefchaouen, the blue town" },
    ],
  },
  {
    keywords: /tangier/i,
    guides: [
      { href: "/blog/what-to-see-in-tangier-best-attractions-things-to-do", label: "What to see in Tangier" },
    ],
  },
  {
    keywords: /casablanca/i,
    guides: [
      { href: "/blog/things-to-do-in-casablanca-15-best-attractions", label: "Things to do in Casablanca" },
    ],
  },
  {
    keywords: /essaouira/i,
    guides: [
      { href: "/blog/things-to-do-in-essaouira-best-attractions-day-trip-tips", label: "Things to do in Essaouira" },
    ],
  },
  {
    keywords: /marrakech|marrakesh/i,
    guides: [
      { href: "/blog/trips-to-marrakech-how-to-plan-your-perfect-trip", label: "Trips to Marrakech: planning guide" },
    ],
  },
];

// Itinerary guide matched to the tour length.
const LENGTH_GUIDES: { keywords: RegExp; guide: GuideLink }[] = [
  { keywords: /\b(14|13|12)[ -]?days?\b|2[ -]?weeks?/i, guide: { href: "/blog/2-weeks-in-morocco-the-ultimate-14-day-morocco-itinerary", label: "2 weeks in Morocco itinerary" } },
  { keywords: /\b(10|11|9)[ -]?days?\b/i, guide: { href: "/blog/10-days-in-morocco-ultimate-10-day-morocco-itinerary", label: "10 days in Morocco itinerary" } },
  { keywords: /\b(7|8)[ -]?days?\b|one[ -]?week/i, guide: { href: "/blog/one-week-in-morocco-the-ultimate-7-day-itinerary", label: "One week in Morocco itinerary" } },
  { keywords: /\b(5|6)[ -]?days?\b/i, guide: { href: "/blog/5-days-in-morocco-complete-5-day-morocco-itinerary", label: "5 days in Morocco itinerary" } },
];

// Practical guides useful for every tour.
const PRACTICAL_GUIDES: GuideLink[] = [
  { href: "/blog/morocco-packing-list-what-to-pack-wear-in-morocco", label: "Morocco packing list" },
  { href: "/blog/tipping-in-morocco-how-much-to-tip-when", label: "Tipping in Morocco" },
  { href: "/blog/paying-in-morocco-cash-cards-atms-guide", label: "Paying in Morocco: cash, cards & ATMs" },
];

// Trusted external sources.
const UNESCO_SITES: { keywords: RegExp; link: GuideLink }[] = [
  { keywords: /ait[ -]?ben[ -]?haddou/i, link: { href: "https://whc.unesco.org/en/list/444/", label: "Ksar of Ait-Ben-Haddou – UNESCO" } },
  { keywords: /\bfes\b|\bfez\b/i, link: { href: "https://whc.unesco.org/en/list/170/", label: "Medina of Fez – UNESCO" } },
  { keywords: /marrakech|marrakesh/i, link: { href: "https://whc.unesco.org/en/list/331/", label: "Medina of Marrakesh – UNESCO" } },
  { keywords: /essaouira/i, link: { href: "https://whc.unesco.org/en/list/753/", label: "Medina of Essaouira – UNESCO" } },
  { keywords: /volubilis/i, link: { href: "https://whc.unesco.org/en/list/836/", label: "Archaeological Site of Volubilis – UNESCO" } },
];

const ALWAYS_EXTERNAL: GuideLink[] = [
  { href: "https://www.visitmorocco.com/en", label: "Visit Morocco – Moroccan National Tourist Office" },
  { href: "https://www.gov.uk/foreign-travel-advice/morocco", label: "UK Foreign Travel Advice: Morocco" },
];

const MAX_INTERNAL = 8;

function pickGuides(searchText: string): { internal: GuideLink[]; external: GuideLink[] } {
  const internal: GuideLink[] = [];
  const seen = new Set<string>();
  const add = (guide: GuideLink) => {
    if (!seen.has(guide.href) && internal.length < MAX_INTERNAL) {
      seen.add(guide.href);
      internal.push(guide);
    }
  };

  const lengthGuide = LENGTH_GUIDES.find((item) => item.keywords.test(searchText));
  if (lengthGuide) add(lengthGuide.guide);

  for (const item of PLACE_GUIDES) {
    if (item.keywords.test(searchText)) item.guides.forEach(add);
  }

  PRACTICAL_GUIDES.forEach(add);

  const external = [
    ...UNESCO_SITES.filter((item) => item.keywords.test(searchText)).map((item) => item.link).slice(0, 3),
    ...ALWAYS_EXTERNAL,
  ];

  return { internal, external };
}

export default function TravelGuides({ searchText, label }: TravelGuidesProps) {
  const { internal, external } = pickGuides(searchText);

  return (
    <section aria-labelledby="travel-guides-heading" className="mx-auto">
      <h2
        id="travel-guides-heading"
        className="text-2xl font-extrabold text-heading sm:text-3xl"
      >
        {label}
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        <div className="rounded-2xl border border-primary/15 bg-card p-5">
          <h3 className="flex items-center gap-2 text-lg font-bold text-heading">
            <BookOpen className="h-5 w-5 text-primary" aria-hidden="true" />
            Our travel guides
          </h3>

          <ul className="mt-4 space-y-3">
            {internal.map((guide) => (
              <li key={guide.href}>
                <Link
                  href={guide.href}
                  className="text-base font-medium text-primary underline underline-offset-4 transition hover:text-primary-hover"
                >
                  {guide.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-2xl border border-primary/15 bg-card p-5">
          <h3 className="flex items-center gap-2 text-lg font-bold text-heading">
            <ExternalLink className="h-5 w-5 text-primary" aria-hidden="true" />
            Useful resources
          </h3>

          <ul className="mt-4 space-y-3">
            {external.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-base font-medium text-primary underline underline-offset-4 transition hover:text-primary-hover"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
