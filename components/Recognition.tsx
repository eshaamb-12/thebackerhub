import Image from "next/image";

const clutchBadges = [
  {
    src: "/new/newcommer18.avif",
    alt: "Clutch Top Company, Advertising Company, 2025",
    width: 320,
    height: 434,
  },
  {
    src: "/new/newcommer19.avif",
    alt: "Clutch Top Company, Public Affairs Company, 2025",
    width: 320,
    height: 434,
  },
  {
    src: "/new/newcommer21.avif",
    alt: "Clutch Top Company, Ecommerce Marketing Agency, 2024",
    width: 320,
    height: 434,
  },
];

const awards = ["Best PPC Campaign", "Best PR Campaign"];

export default function Recognition() {
  return (
    <section className="bg-[#f3f3f3] px-6 py-16 sm:py-24" aria-labelledby="recognition-heading">
      <h2
        id="recognition-heading"
        className="text-center text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] text-neutral-950"
      >
        Recognized by the industry
      </h2>

      <div className="mx-auto mt-10 flex max-w-[1240px] flex-col gap-10 sm:mt-14 sm:gap-[52px]">
        <ul className="flex flex-wrap items-center justify-center gap-x-7 gap-y-6 lg:gap-x-[52px]">
          <li>
            <Image
              src="/new/newcommer04.webp"
              alt="Kickstarter Premier Partner"
              width={1080}
              height={468}
              className="h-12 w-auto rounded-lg sm:h-16"
            />
          </li>
          <li>
            <span className="flex h-12 items-center rounded-lg bg-white px-4 shadow-[inset_0_0_0_1px_#e6e6e6] sm:h-16 sm:px-[22px]">
              <img
                src="/new/newcommer05.svg"
                alt="Indiegogo Certified Expert"
                className="h-7 w-auto sm:h-[38px]"
              />
            </span>
          </li>
          <li>
            <a
              href="https://clutch.co/profile/tcf-team"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Rated 4.8 on Clutch"
              className="flex items-center gap-3 text-neutral-950"
            >
              <img
                src="/new/newcommer02.png.svg"
                alt=""
                className="h-7 w-auto sm:h-10"
              />
              <span className="text-[24px] leading-none font-medium tracking-tight sm:text-[34px]">
                4.8 <span className="text-[19px] text-[#ef4335] sm:text-[26px]">★</span>
              </span>
            </a>
          </li>
          <li>
            <img
              src="/new/newcommer14.svg"
              alt="Featured in Forbes"
              className="h-[26px] w-auto brightness-0 sm:h-9"
            />
          </li>
          <li>
            <img
              src="/new/newcommer15.svg"
              alt="Featured in Business Insider"
              className="h-[30px] w-auto brightness-0 sm:h-10"
            />
          </li>
          <li>
            <img
              src="/new/newcommer16.svg"
              alt="Featured in Entrepreneur"
              className="h-[19px] w-auto brightness-0 sm:h-[26px]"
            />
          </li>
        </ul>

        <ul className="flex flex-wrap items-center justify-center gap-x-4 gap-y-6 sm:gap-x-[30px]">
          {awards.map((label) => (
            <li key={label} className="flex flex-col items-center">
              <Image
                src="/new/newcommer17.avif"
                alt={`US Agency Awards 2025 Winner, ${label}`}
                width={320}
                height={259}
                className="h-[104px] w-auto sm:h-[118px]"
              />
              <span className="mt-3.5 border-2 border-[#02a79d] px-3 py-2 text-[12.5px] leading-none font-bold tracking-wide text-[#de2c64] uppercase">
                {label}
              </span>
            </li>
          ))}
          {clutchBadges.map((badge) => (
            <li key={badge.alt}>
              <Image
                src={badge.src}
                alt={badge.alt}
                width={badge.width}
                height={badge.height}
                className="h-32 w-auto sm:h-40 lg:h-44"
              />
            </li>
          ))}
          <li>
            <Image
              src="/new/newcommer22.avif"
              alt="The Manifest, Public Affairs Company, Global, 2024"
              width={320}
              height={401}
              className="h-[128px] w-auto sm:h-[150px] lg:h-[170px]"
            />
          </li>
        </ul>
      </div>
    </section>
  );
}
