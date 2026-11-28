import Image from "next/image";
import Link from "next/link";
import TypeLine from "@/components/TypeLine";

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

export default function HomeBanner() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[460px] sm:h-[500px]">
        <Image
          src="/new/newcommer01.webp"
          alt=""
          fill
          priority
          sizes="100vw"
          className="object-cover object-[center_18%]"
        />
        <div className="absolute inset-0 bg-white/25" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(255,255,255,0.78)_0%,rgba(255,255,255,0.4)_42%,rgba(255,255,255,0.08)_74%,transparent_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-48 bg-gradient-to-b from-transparent to-white" />
      </div>

      <div className="relative mx-auto flex max-w-[760px] flex-col items-center px-5 pb-14 pt-10 text-center sm:px-8 sm:pt-14">
        <p className="text-[11px] font-medium tracking-[0.22em] text-neutral-500 uppercase">
          Crowdfunding marketing agency
        </p>

        <h1 className="mt-4 text-[clamp(28px,7.4vw,64px)] leading-[1.05] font-semibold tracking-[-0.03em] text-neutral-950">
          Your
          <br />
          <span className="sr-only">whole campaign,</span>
          <TypeLine />
          <br />
          run in-house.
        </h1>

        <p className="mt-5 max-w-[520px] text-[16px] leading-7 text-neutral-600 sm:text-[17px]">
          Our dedicated team of experts handles every part of your Kickstarter
          or Indiegogo campaign, from strategy and marketing to launch and
          scaling.
        </p>

        <Link
          href="#apply"
          className="mt-6 inline-flex items-center gap-3 rounded-full border border-neutral-300 bg-white py-1.5 pl-5 pr-1.5 text-[15px] font-medium text-neutral-950 transition-colors hover:border-neutral-400"
        >
          Apply Now
          <span className="grid size-8 place-items-center rounded-full bg-[#F5B400] text-neutral-950">
            <ArrowIcon />
          </span>
        </Link>

        <div className="mt-12 flex flex-col items-center gap-8 sm:mt-14 sm:flex-row sm:items-start sm:gap-0">
          <div className="px-8 text-center sm:px-12">
            <p className="text-[44px] leading-none font-semibold tracking-tight text-neutral-950 sm:text-[52px]">
              $520M+
            </p>
            <p className="mt-3 text-sm text-neutral-500">
              Raised across campaigns
            </p>
          </div>
          <div className="hidden h-16 w-px bg-neutral-200 sm:block" aria-hidden="true" />
          <div className="px-8 text-center sm:px-12">
            <p className="text-[44px] leading-none font-semibold tracking-tight text-neutral-950 sm:text-[52px]">
              $1.2M
            </p>
            <p className="mx-auto mt-3 max-w-[180px] text-balance text-sm leading-5 text-neutral-500">
              Average raise per campaign since 2016
            </p>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
          <div className="flex h-14 items-center gap-3 rounded-2xl border border-neutral-200 bg-white px-4 shadow-[0_1px_2px_rgba(0,0,0,0.04)]">
            <img
              src="/new/newcommer02.png.svg"
              alt="Clutch"
              className="h-[22px] w-auto"
            />
            <span className="text-lg font-semibold tracking-tight text-neutral-950">
              4.8
            </span>
            <svg viewBox="0 0 16 16" className="size-4 text-[#E23B2F]" aria-hidden="true">
              <path
                fill="currentColor"
                d="M8 1.4 9.7 6h4.8l-3.9 2.9 1.5 4.7L8 10.8 4 13.6l1.5-4.7L1.6 6H6.4L8 1.4Z"
              />
            </svg>
            <span className="h-6 w-px bg-neutral-200" aria-hidden="true" />
            <a
              href="https://clutch.co"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm text-neutral-600 hover:text-neutral-950"
            >
              <svg viewBox="0 0 16 16" className="size-4" aria-hidden="true">
                <path
                  d="M2.5 3.5h11v7.2H6.2L3.2 13V10.7H2.5V3.5Z"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.3"
                  strokeLinejoin="round"
                />
              </svg>
              View reviews
            </a>
          </div>

          <Image
            src="/new/newcommer04.webp"
            alt="Kickstarter Premier Partner"
            width={1080}
            height={468}
            className="h-14 w-auto rounded-xl"
          />

          <div className="flex h-14 items-center rounded-xl bg-[#E51075] px-4">
            <img
              src="/new/newcommer05.svg"
              alt="Indiegogo Certified Expert"
              className="h-8 w-auto [filter:brightness(0)_invert(1)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
