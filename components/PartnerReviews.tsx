import Image from "next/image";

const reviews = [
  {
    brand: "Cheerble",
    amount: "$1,979,153",
    note: "across four campaigns",
    quote: "I recommend TCF as your perfect long-term partner for running your marketing.",
    name: "Hannah Huang",
    role: "Creator, Cheerble",
    photo: "/new/hannah.avif",
  },
  {
    brand: "HYPHEN",
    amount: "$1,761,446",
    note: "raised",
    quote:
      "Through targeted efforts, data-driven methods and precise reporting, we were able to surpass our ROAS goals.",
    name: "Lorenzo Filiberto & Carlo Edoardo",
    role: "CEO & COO, Ferraris Group",
    photo: "/new/hyphen.avif",
  },
  {
    brand: "YASHICA Vision",
    amount: "$1,151,168",
    note: "raised",
    quote: "We consider TCF as a long term reliable partner and hope to work again very soon!",
    name: "Amy Lui",
    role: "Marketing and Product Development Manager, YASHICA",
    photo: "/new/newcommer38.png",
  },
  {
    brand: "GoChess",
    amount: "$4,049,770",
    note: "raised",
    quote:
      "Their great personal attitude, their professionalism, and their dedication made them a true part of our team.",
    name: "Udi Dor",
    role: "CEO, Particula",
    initial: "UD",
  },
  {
    brand: "Duovox Ultra",
    amount: "$1,302,101",
    note: "raised",
    quote: "The most unique part of TCF was their dedicated team.",
    name: "Anonymous",
    role: "Director, Duovox",
    initial: "D",
  },
  {
    brand: "PomaBrush",
    amount: "$627,821",
    note: "raised",
    quote:
      "TCF's PR team got us featured in TechCrunch, and it made all the difference for our campaign!",
    name: "PomaBrush",
    role: "Campaign creator",
    initial: "P",
  },
  {
    brand: "Kode Dot",
    amount: "$3,366,566",
    note: "raised",
    quote:
      "TCF Team’s close collaboration and understanding of our company culture and empathy with the customer were impressive.",
    name: "Luis Miguel Collado",
    role: "CTOO, KODE DIY",
    initial: "LC",
  },
  {
    brand: "EthyloKey",
    amount: "$251,816",
    note: "raised",
    quote:
      "TCF Team's capacity to rapidly understand the technology and how to communicate about it was impressive.",
    name: "Jaime Alonso Blanco",
    role: "CEO, Ethylowheel",
    initial: "JB",
  },
  {
    brand: "Aerionn Forma",
    amount: "$1,200,919",
    note: "raised",
    quote:
      "They specialize in crowdfunding marketing, and that focus shows in the speed and quality of their decision-making.",
    name: "Anonymous",
    role: "Executive, Aerionn",
    initial: "A",
  },
];

export default function PartnerReviews() {
  return (
    <section id="reviews" className="bg-[#f3f3f3] px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-[1180px]">
        <div className="mb-8 flex flex-col items-start gap-4 sm:mb-12 sm:flex-row sm:items-end sm:justify-between">
          <h2 className="text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] text-neutral-950">
            What Our Partners Say
          </h2>
          <a
            href="https://clutch.co/profile/tcf-team"
            target="_blank"
            rel="noopener noreferrer"
            className="group/link inline-flex items-center gap-2 border-b-2 border-[#F5B400] py-2.5 pb-1 text-base font-medium whitespace-nowrap text-neutral-950"
          >
            All reviews on Clutch
            <svg viewBox="0 0 24 24" className="size-4 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" aria-hidden="true">
              <path
                d="M7 17 17 7M8 7h9v9"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="square"
              />
            </svg>
          </a>
        </div>

        <ul className="grid list-none grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {reviews.map((review) => (
            <li key={review.brand} className="group relative flex">
              <figure className="flex w-full flex-col overflow-hidden rounded-[14px] bg-white transition duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] group-hover:z-10 group-hover:scale-105 group-hover:shadow-[0_28px_56px_-24px_rgba(30,30,30,0.38)]">
                <div className="relative flex flex-wrap items-baseline justify-between gap-x-3.5 gap-y-1.5 overflow-hidden bg-[#1a1a1a] px-6 pt-[18px] pb-9 text-white">
                  <span className="pointer-events-none absolute -right-[18%] -bottom-[120%] aspect-square w-[62%] rounded-full bg-[radial-gradient(closest-side,rgba(245,180,0,0.3),transparent)] opacity-55 transition-opacity duration-500 group-hover:opacity-100" />
                  <p className="relative inline-flex items-center gap-2 text-[15px] leading-tight font-medium">
                    <span className="size-1.5 shrink-0 rounded-full bg-[#F5B400]" />
                    {review.brand}
                  </p>
                  <p className="relative whitespace-nowrap tabular-nums">
                    <b className="text-[18px] leading-none font-medium tracking-[-0.01em] text-[#F5B400]">
                      {review.amount}
                    </b>
                    <span className="ml-1 text-[13px] leading-none font-normal text-[#bdbdbd]">
                      {review.note}
                    </span>
                  </p>
                </div>
                <div className="relative z-[1] -mt-[18px] flex flex-1 flex-col rounded-t-[18px] bg-white px-6 pt-7 pb-5 sm:px-7">
                  <blockquote className="flex-1 text-[clamp(20px,1.7vw,24px)] leading-[1.3] font-normal tracking-[-0.012em] text-pretty text-neutral-950 [text-indent:-0.42em]">
                    <p>“{review.quote}”</p>
                  </blockquote>
                  <figcaption className="mt-6 flex min-h-[50px] items-center gap-2.5 border-t border-[#f3f3f3] pt-4">
                    <span className="grid size-8 shrink-0 place-items-center overflow-hidden rounded-full bg-[#1a1a1a] text-[12px] font-medium tracking-wide text-white shadow-[0_0_0_2px_#F5B400]">
                      {review.photo ? (
                        <Image
                          src={review.photo}
                          alt=""
                          width={32}
                          height={32}
                          className="size-full object-cover"
                        />
                      ) : (
                        review.initial
                      )}
                    </span>
                    <span className="min-w-0">
                      <b className="block text-sm leading-tight font-medium text-neutral-950">
                        {review.name}
                      </b>
                      <span className="mt-0.5 block text-[12.5px] leading-snug text-[#6d6d6d]">
                        {review.role}
                      </span>
                    </span>
                  </figcaption>
                </div>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
