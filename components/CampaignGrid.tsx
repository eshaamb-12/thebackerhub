import Image from "next/image";
import Link from "next/link";

const campaigns = [
  {
    tag: "Tech & Gear",
    title: "Lumia 2 Smart Earrings: Discreet Next-Gen Health Tracking",
    raised: "$2,030,193",
    backers: "6,133",
    image: "/new/newcommer09.webp",
    alt: "Close-up of a Lumia 2 smart earring worn on an ear",
  },
  {
    tag: "Tech & Gear",
    title: "BB-777: The Iconic Boombox, Perfectly Recreated",
    raised: "$7,133,869",
    backers: "9,337",
    image: "/new/newcommer06.webp",
    alt: "BB-777 retro boombox on a subway platform",
  },
  {
    tag: "Night Vision",
    title: "Night Storm X3: Native 4K Full-Color in Pitch-Black at 1500m",
    raised: "$3,223,559",
    backers: "5,819",
    image: "/new/newcommer23.webp",
    alt: "Night Storm X3 device in wet grass",
  },
  {
    tag: "Tech & Gear",
    title: "Kode Dot: The All-In-One Device for Makers, Hackers & Geeks",
    raised: "$3,366,566",
    backers: "16,193",
    image: "/new/newcommer08.webp",
    alt: "Kode Dot pocket device, front and back",
  },
  {
    tag: "Innovation",
    title: "BLOOMIN8 E-Ink Canvas-World's First Smart COLOUR E-Ink Frame",
    raised: "$1,584,626",
    backers: "2,272",
    image: "/new/newcommer24.webp",
    alt: "BLOOMIN8 e-ink art frame beside a phone",
  },
];

function TrendIcon() {
  return (
    <svg viewBox="0 0 20 10" className="h-2 w-4" aria-hidden="true">
      <path
        d="M1 9.11 6.99 4.2l3.16 3.86 6.41-5.25"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M17.82 5.78 20 0l-6.1 1 3.92 4.78Z" fill="currentColor" />
    </svg>
  );
}

function ArrowIcon() {
  return (
    <svg viewBox="0 0 16 16" className="size-3.5" aria-hidden="true">
      <path
        d="M4 12 12 4M6.5 4H12v5.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export default function CampaignGrid() {
  return (
    <section id="portfolio" className="bg-[#f3f3f3] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-7 flex flex-col items-start gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="max-w-[760px] text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] text-balance text-neutral-950">
            Campaigners We Helped Exceed Their Goals
          </h2>
          <Link
            href="#projects"
            className="inline-flex items-center gap-2.5 border-b-2 border-[#F5B400] py-2.5 pb-1 text-base font-medium whitespace-nowrap text-neutral-950"
          >
            All projects
            <svg viewBox="0 0 24 24" className="size-[18px] transition-transform duration-300 hover:translate-x-0.5" aria-hidden="true">
              <path
                d="M4 12h15M13 6l6 6-6 6"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
            </svg>
          </Link>
        </div>

        <ul className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {campaigns.map((campaign) => (
            <li key={campaign.title} className="group relative flex">
              <a
                href="#projects"
                className="flex w-full flex-col overflow-hidden rounded-[14px] bg-white text-neutral-950 transition duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:z-10 group-hover:scale-105 group-hover:shadow-[0_28px_56px_-24px_rgba(30,30,30,0.35)]"
              >
                <div className="relative aspect-video overflow-hidden bg-neutral-100">
                  <Image
                    src={campaign.image}
                    alt={campaign.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition duration-700 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:scale-[1.06]"
                  />
                  <span className="absolute top-3 left-3 rounded-full bg-white/95 px-3 py-1.5 text-[13px] leading-none text-neutral-700">
                    {campaign.tag}
                  </span>
                </div>
                <div className="relative z-[1] -mt-[18px] flex flex-1 flex-col rounded-t-[18px] bg-white px-5 pt-5 pb-5">
                  <h3 className="min-h-[2.6em] border-b border-neutral-100 pb-4 text-[17px] leading-[1.3] font-medium tracking-[-0.005em] sm:text-[19px]">
                    {campaign.title}
                  </h3>
                  <div className="mt-auto flex items-end justify-between gap-4 pt-4">
                    <div className="flex flex-col gap-1.5">
                      <span className="inline-flex items-center gap-1.5 text-[13px] text-neutral-500">
                        <TrendIcon />
                        raised
                      </span>
                      <span className="text-[26px] leading-none font-medium tracking-[-0.02em] tabular-nums sm:text-[30px]">
                        {campaign.raised}
                      </span>
                    </div>
                    <div className="flex flex-col items-end gap-1.5 text-right">
                      <span className="text-[13px] text-neutral-500">backers</span>
                      <span className="text-[18px] leading-none font-medium text-neutral-700 tabular-nums sm:text-[20px]">
                        {campaign.backers}
                      </span>
                    </div>
                  </div>
                </div>
              </a>
            </li>
          ))}

          <li className="group relative flex">
            <Link
              href="#apply"
              className="relative flex min-h-full w-full flex-col items-center justify-center gap-7 overflow-hidden rounded-[14px] bg-[#1a1a1a] px-8 py-12 text-center text-white transition duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:z-10 group-hover:scale-105 group-hover:shadow-[0_28px_56px_-24px_rgba(30,30,30,0.45)]"
            >
              <span className="pointer-events-none absolute bottom-[-55%] left-1/2 aspect-square w-[110%] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,rgba(245,180,0,0.32),transparent)] opacity-85 transition-opacity duration-500 group-hover:opacity-100" />
              <p className="relative text-[clamp(34px,3.2vw,44px)] leading-[1.02] font-medium tracking-[-0.02em]">
                Your
                <br />
                Campaign
              </p>
              <span className="relative inline-flex items-center gap-3 rounded-full border border-white/20 bg-[#1a1a1a] py-1 pr-1 pl-5 text-[15px] font-medium transition duration-300 group-hover:border-[#F5B400] group-hover:bg-[#F5B400] group-hover:text-neutral-950">
                Apply Now
                <span className="grid size-9 place-items-center rounded-full bg-[#F5B400] text-neutral-950 transition duration-300 group-hover:rotate-45 group-hover:bg-neutral-950 group-hover:text-[#F5B400]">
                  <ArrowIcon />
                </span>
              </span>
            </Link>
          </li>
        </ul>
      </div>
    </section>
  );
}
