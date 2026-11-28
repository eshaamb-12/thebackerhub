import Image from "next/image";
import Link from "next/link";

const offers = [
  {
    num: "01",
    lead: true,
    title: "Full Campaign Management",
    copy: "Maximize crowdfunding with a synchronized team of specialists optimizing every channel—from ads and PR to influencers, SMM and content creation.",
    image: "/new/newcommer25.webp",
    alt: "Team of specialists with cameras, phones, and campaign materials",
    points: [
      "Market research",
      "Competitor analysis",
      "Product positioning",
      "Campaign goal setting",
      "Strategy for the specific product category",
      "Product and campaign briefs",
      "Price testing",
      "Launch day checklist",
      "First 48 hours strategy",
      "Funding curve analysis",
      "Client daily reporting",
      "Daily reporting",
      "Weekly performance analysis",
      "Client communication",
      "Final campaign report",
      "Ad account setup",
      "Pixel installation",
      "Meta ad testing",
      "Google ad testing",
      "Daily ad performance review",
      "CPL tracking",
      "ROAS monitoring",
      "CPA threshold management",
      "Budget reallocation",
      "Ad scaling decisions",
      "Retargeting campaign setup",
      "A/B testing creatives",
      "Influencer mapping",
      "Influencer activation",
      "Monitoring influencer content and distribution",
      "PR list building",
      "Journalist outreach",
      "Press release distribution",
      "Audience profiling",
      "Messaging strategy",
      "New visuals and copy to avoid ad fatigue",
      "Email sequence writing",
      "Email list cleanup and warmup",
      "Email marketing coordination",
      "Prelaunch page creation",
      "Pre-launch funnel setup",
      "Lead generation",
      "VIP group setup",
      "Prelaunch data analysis",
      "Landing page structure",
      "Campaign page structure",
      "Campaign page optimization",
      "Campaign page edits",
      "Conversion rate optimization",
      "Creative brief",
      "Video production oversight",
      "Photography direction",
      "Ad creative production",
      "Add-ons and reward strategy",
      "AOV boosting strategies",
      "Stretch goal strategy",
      "Upsell sequence setup",
      "Cross-sell offer management",
      "Pricing adjustments",
      "Backer survey creation",
      "Late pledge setup",
      "Pledge manager configuration",
      "VIP backer group activation",
      "Backer comment management",
      "Backer support and community management",
      "Creator updates",
    ],
  },
  {
    num: "02",
    title: "Advertising",
    copy: "Achieve up to 4× ROI with tailored, data-driven crowdfunding ads tested for high-converting backers across all platforms.",
    image: "/new/newcommer26.webp",
    alt: "Advertising team around a desk with a laptop and campaign books",
    points: [
      "Ad account setup",
      "Pixel installation",
      "Meta ad testing",
      "Google ad testing",
      "Daily ad performance review",
      "CPL tracking",
      "ROAS monitoring",
      "CPA threshold management",
      "Budget reallocation",
      "Ad scaling decisions",
      "Retargeting campaign setup",
      "A/B testing creatives",
    ],
  },
  {
    num: "03",
    title: "Influencer Marketing",
    copy: "Mobilize 1,000+ trusted influencers from micro to mega to amplify reach, boost credibility, and drive campaign momentum.",
    image: "/new/newcommer27.webp",
    alt: "Influencer team gathered around a table with phones and laptops",
    points: [
      "Influencer mapping",
      "Influencer activation",
      "Monitoring influencer content and distribution",
    ],
  },
  {
    num: "04",
    title: "PR",
    copy: "Land in Forbes, BBC, and more with creative pitches that secure media attention, build trust, and drive backer traffic.",
    image: "/new/newcommer28.webp",
    alt: "PR specialist holding a keyboard and a magazine",
    points: ["PR list building", "Journalist outreach", "Press release distribution"],
  },
  {
    num: "05",
    title: "Social Media Marketing",
    copy: "Expand your early community by 20k+ members with engaging, campaign-driven content crafted to build loyal backers.",
    image: "/new/newcommer29.webp",
    alt: "Social team filming and posting from a shared desk",
    points: [
      "Audience profiling",
      "Messaging strategy",
      "New visuals and copy to avoid ad fatigue",
    ],
  },
  {
    num: "06",
    title: "Email Marketing",
    copy: "Add $100k+ revenue with expertly tailored emails proven to convert using segment-specific funnels and compelling CTAs.",
    image: "/new/newcommer30.webp",
    alt: "Email marketer working on a laptop in a lounge chair",
    points: [
      "Email sequence writing",
      "Email list cleanup and warmup",
      "Email marketing coordination",
    ],
  },
  {
    num: "07",
    title: "Lead Generation",
    copy: "A strong start is the foundation of any successful campaign. TCF Team helps you gather a dedicated crowd before you even launch.",
    image: "/new/newcommer31.webp",
    alt: "Team seated in a row, ready for a prelaunch briefing",
    points: [
      "Prelaunch page creation",
      "Pre-launch funnel setup",
      "Lead generation",
      "VIP group setup",
      "Prelaunch data analysis",
    ],
  },
  {
    num: "08",
    title: "Campaign Page Creation",
    copy: "Your campaign page is your digital storefront. We design every detail to turn visits into pledges and make your project stand out.",
    image: "/new/newcommer32.webp",
    alt: "Page team at a desk with a laptop, phone, and magazine",
    points: [
      "Landing page structure",
      "Campaign page structure",
      "Campaign page optimization",
      "Campaign page edits",
      "Conversion rate optimization",
    ],
  },
  {
    num: "09",
    title: "Content Creation",
    copy: "Struggling to convey your innovation's value to potential backers? TCF Team's Crowdfunding Content Creation Service turns your ideas into compelling narratives that drive pledges.",
    image: "/new/newcommer33.webp",
    alt: "Content team shooting photos and reviewing layouts",
    points: [
      "Creative brief",
      "Video production oversight",
      "Photography direction",
      "Ad creative production",
    ],
  },
  {
    num: "10",
    title: "Pledge Management",
    copy: "TCF’s expert Pledge Management Service ensures no opportunity is missed, strategically enhancing each aspect of your crowdfunding campaign.",
    image: "/new/newcommer34.webp",
    alt: "Pledge management team posed together",
    points: [
      "Add-ons and reward strategy",
      "AOV boosting strategies",
      "Stretch goal strategy",
      "Upsell sequence setup",
      "Cross-sell offer management",
      "Pricing adjustments",
      "Backer survey creation",
      "Late pledge setup",
      "Pledge manager configuration",
    ],
  },
  {
    num: "11",
    title: "Sales and Support",
    copy: "Every interaction with potential backers is an opportunity. With TCF, you can transform those moments into meaningful connections and increased pledges.",
    image: "/new/newcommer35.webp",
    alt: "Sales and support team working around a campaign table",
    points: [
      "VIP backer group activation",
      "Backer comment management",
      "Backer support and community management",
      "Creator updates",
    ],
  },
];

function PointRow({ points }: { points: string[] }) {
  return (
    <span className="flex shrink-0 items-center">
      {points.map((point) => (
        <span
          key={point}
          className="mr-4 inline-flex shrink-0 items-center gap-4 text-sm leading-5 whitespace-nowrap text-[#5e5e5e]"
        >
          {point}
          <span className="size-1 shrink-0 rounded-full bg-[#F5B400]" />
        </span>
      ))}
    </span>
  );
}

export default function WhatWeOffer() {
  return (
    <section id="services" className="bg-[#111111] px-4 py-16 text-white sm:px-6 sm:py-24">
      <style>{`
        @keyframes offer-marquee {
          to { transform: translateX(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .offer-run { animation: none !important; }
          .offer-run > span + span { display: none; }
        }
      `}</style>
      <div className="mx-auto max-w-[1180px]">
        <h2 className="mb-8 text-center text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] sm:mb-14">
          What We Offer
        </h2>
        <ol className="mx-auto flex max-w-[912px] list-none flex-col gap-8 sm:gap-11">
          {offers.map((offer) => (
            <li key={offer.num} className="relative pb-10">
              <Link
                href="#apply"
                className="group relative z-[2] grid grid-cols-1 gap-[18px] overflow-hidden rounded-[20px] bg-white p-3 pb-[18px] text-[#1a1a1a] shadow-[0_10px_18px_-12px_rgba(0,0,0,0.35)] md:grid-cols-[minmax(0,1fr)_minmax(0,320px)] md:gap-7 md:rounded-3xl md:p-6 min-[992px]:grid-cols-[minmax(0,1fr)_minmax(0,380px)] min-[992px]:gap-9"
              >
                <span className="order-2 flex flex-col items-start px-1.5 pt-1 md:order-1 md:px-1 md:pt-1">
                  <span
                    className={`mb-4 grid size-[34px] place-items-center rounded-full text-[13px] font-medium tabular-nums md:mb-[22px] md:size-10 md:text-[15px] ${
                      offer.lead ? "bg-[#F5B400] text-[#1a1a1a]" : "bg-[#1a1a1a] text-white"
                    }`}
                  >
                    {offer.num}
                  </span>
                  <h3 className="mb-2 text-[24px] leading-[1.08] font-medium tracking-[-0.015em] md:text-[30px]">
                    {offer.title}
                  </h3>
                  <p className="mb-[18px] max-w-[460px] text-[15px] leading-normal text-[#6d6d6d] md:text-[17px] md:leading-[1.5]">
                    {offer.copy}
                  </p>
                  <span className="mt-5 grid size-[34px] place-items-center rounded-full shadow-[inset_0_0_0_1px_#d9d9d9] transition duration-300 group-hover:rotate-45 group-hover:bg-[#F5B400] group-hover:shadow-none md:mt-auto md:size-10">
                    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
                      <path
                        d="M7 17 17 7M8 7h9v9"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="square"
                      />
                    </svg>
                  </span>
                </span>
                <span className="relative order-1 block aspect-video min-w-0 overflow-hidden rounded-xl bg-[#f3f3f3] md:order-2 md:aspect-auto md:h-full md:min-h-[210px] md:rounded-2xl">
                  <Image
                    src={offer.image}
                    alt={offer.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 380px"
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.04]"
                  />
                </span>
              </Link>
              <div
                className="pointer-events-none absolute inset-x-3 bottom-0 z-[1] flex h-14 items-center overflow-hidden rounded-b-[14px] bg-[#f3f3f3] pt-5 md:inset-x-6 md:h-16 md:rounded-b-[18px] md:pt-6"
                aria-hidden="true"
              >
                <div className="w-full overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_64px,#000_calc(100%-64px),transparent)]">
                  <div
                    className="offer-run flex w-max [animation-name:offer-marquee] [animation-timing-function:linear] [animation-iteration-count:infinite]"
                    style={{
                      animationDuration: `${Math.max(14, Math.round(offer.points.reduce((total, point) => total + point.length + 4, 0) * 0.11))}s`,
                    }}
                  >
                    <PointRow points={offer.points} />
                    <PointRow points={offer.points} />
                  </div>
                </div>
              </div>
              <ul className="sr-only">
                {offer.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
        <p className="mt-9 text-center sm:mt-12">
          <Link
            href="#apply"
            className="inline-flex items-center gap-2.5 border-b-2 border-[#F5B400] py-2.5 pb-1 text-base font-medium"
          >
            All services
            <svg viewBox="0 0 24 24" className="size-[18px]" aria-hidden="true">
              <path
                d="M4 12h15M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
            </svg>
          </Link>
        </p>
      </div>
    </section>
  );
}
