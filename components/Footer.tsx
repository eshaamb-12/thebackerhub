import Link from "next/link";

const services = [
  ["Full Campaign Management", "#services"],
  ["Advertising", "#services"],
  ["Influencer Marketing", "#services"],
  ["PR", "#services"],
  ["Social Media Marketing", "#services"],
  ["Email Marketing", "#services"],
  ["Lead Generation", "#services"],
  ["Campaign Page Creation", "#services"],
  ["Content Creation", "#services"],
  ["Pledge Management", "#services"],
  ["Sales and Support", "#services"],
] as const;

const company = [
  ["Case Studies", "#projects"],
  ["Projects", "#projects"],
  ["Who We Are", "#team"],
  ["Team", "#team"],
  ["Reviews", "#reviews"],
  ["FAQ", "#faq"],
  ["Career", "#team"],
] as const;

const resources = [
  ["Blog", "#faq"],
  ["Podcast", "#faq"],
] as const;

const legal = [
  ["Privacy Policy", "#faq"],
  ["Cookie Policy", "#faq"],
  ["Terms & Conditions", "#faq"],
] as const;

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4.5 3C3.67157 3 3 3.67157 3 4.5V19.5C3 20.3284 3.67157 21 4.5 21H19.5C20.3284 21 21 20.3284 21 19.5V4.5C21 3.67157 20.3284 3 19.5 3H4.5ZM8.52076 7.00272C8.52639 7.95897 7.81061 8.54819 6.96123 8.54397C6.16107 8.53975 5.46357 7.90272 5.46779 7.00413C5.47201 6.15897 6.13998 5.47975 7.00764 5.49944C7.88795 5.51913 8.52639 6.1646 8.52076 7.00272ZM12.2797 9.76176H9.75971H9.7583V18.3216H12.4217V18.1219C12.4217 17.742 12.4214 17.362 12.4211 16.9819C12.4203 15.9674 12.4194 14.9532 12.4246 13.9397C12.426 13.6936 12.4372 13.4377 12.5005 13.2028C12.7381 12.3253 13.5271 11.7586 14.4074 11.8979C14.9727 11.9864 15.3467 12.3141 15.5042 12.8471C15.6013 13.1803 15.6449 13.5389 15.6491 13.8863C15.6605 14.9339 15.6589 15.9815 15.6573 17.0292C15.6567 17.3992 15.6561 17.769 15.6561 18.1388V18.3202H18.328V18.1149C18.328 17.6629 18.3278 17.211 18.3275 16.7591C18.327 15.6293 18.3264 14.5001 18.3294 13.3702C18.3308 12.8597 18.276 12.3563 18.1508 11.8627C17.9638 11.1286 17.5771 10.5211 16.9485 10.0824C16.5027 9.77019 16.0133 9.5691 15.4663 9.5466C15.404 9.54401 15.3412 9.54062 15.2781 9.53721C14.9984 9.52209 14.7141 9.50673 14.4467 9.56066C13.6817 9.71394 13.0096 10.0641 12.5019 10.6814C12.4429 10.7522 12.3852 10.8241 12.2991 10.9314L12.2797 10.9557V9.76176ZM5.68164 18.3244H8.33242V9.76733H5.68164V18.3244Z"
        fill="currentColor"
      />
    </svg>
  );
}

function YouTubeIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M20.5686 4.77345C21.5163 5.02692 22.2555 5.76903 22.5118 6.71673C23.1821 9.42042 23.1385 14.5321 22.5259 17.278C22.2724 18.2257 21.5303 18.965 20.5826 19.2213C17.9071 19.8831 5.92356 19.8015 3.40294 19.2213C2.45524 18.9678 1.71595 18.2257 1.45966 17.278C0.827391 14.7011 0.871044 9.25144 1.44558 6.73081C1.69905 5.78311 2.44116 5.04382 3.38886 4.78753C6.96561 4.0412 19.2956 4.282 20.5686 4.77345ZM9.86682 8.70227L15.6122 11.9974L9.86682 15.2925V8.70227Z"
        fill="currentColor"
      />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="size-full" fill="none" aria-hidden="true">
      <rect x="3.9" y="3.9" width="16.2" height="16.2" rx="4.6" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="3.7" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.75" cy="7.25" r="1.15" fill="currentColor" />
    </svg>
  );
}

const social = [
  { label: "TCF on LinkedIn", href: "https://www.linkedin.com/company/tcf-team/", icon: LinkedInIcon },
  { label: "TCF on YouTube", href: "https://www.youtube.com/@tcf.agency", icon: YouTubeIcon },
  { label: "TCF on Instagram", href: "https://www.instagram.com/tcf.agency/", icon: InstagramIcon },
];

function Column({ title, links, all }: { title: string; links: readonly (readonly [string, string])[]; all?: readonly [string, string] }) {
  return (
    <div className={title === "Services" ? "row-span-2 md:row-span-1" : undefined}>
      <p className="mb-[1.375rem] text-[13px] leading-none font-medium tracking-[0.12em] text-[#8c8c8c] uppercase">{title}</p>
      <ul className="flex flex-col gap-3">
        {links.map(([label, href]) => (
          <li key={label}>
            <Link href={href} className="text-base leading-6 text-[#efeeee] transition-colors hover:text-[#F5B400]">
              {label}
            </Link>
          </li>
        ))}
        {all ? (
          <li>
            <Link href={all[1]} className="text-base leading-6 text-[#8c8c8c] transition-colors hover:text-[#F5B400]">
              {all[0]}
            </Link>
          </li>
        ) : null}
      </ul>
    </div>
  );
}

export default function Footer() {
  return (
    <footer className="overflow-hidden rounded-t-[1.875rem] bg-[#1e1e1e] text-white min-[480px]:rounded-t-[3rem]">
      <div className="mx-auto w-full max-w-[85rem] px-4 pt-12 sm:px-6 md:pt-16 min-[1200px]:pt-24">
        <div className="grid gap-14 min-[1200px]:grid-cols-[minmax(0,1.15fr)_minmax(0,2fr)] min-[1200px]:gap-x-24">
          <div className="flex flex-col items-start gap-8">
            <p className="max-w-[28ch] text-[clamp(1.625rem,2.3vw,2rem)] leading-[1.3] font-medium text-[#6f6f6f] min-[1200px]:max-w-[22ch]">
              We love working alongside ambitious brands and people. Drop us a line if you’d like us to build something great together.
            </p>
            <ul className="flex gap-3">
              {social.map((item) => (
                <li key={item.label}>
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="block size-6 text-white transition-colors hover:text-[#F5B400]"
                  >
                    <item.icon />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 md:grid-cols-3 md:gap-x-12">
            <Column title="Services" links={services} all={["All services", "#services"]} />
            <Column title="Company" links={company} />
            <Column title="Resources" links={resources} />
          </nav>
        </div>

        <div className="mt-14 flex flex-col gap-4 border-t border-[#343434] py-7 md:mt-20 md:flex-row md:flex-wrap md:items-start md:justify-between md:gap-x-10">
          <address className="flex flex-col gap-2 text-[15px] leading-normal text-[#8c8c8c] not-italic md:flex-row md:flex-wrap md:gap-x-8">
            <p>
              For Business Inquiries:{" "}
              <a href="mailto:tcf@tcf.team" className="underline decoration-1 underline-offset-2 transition-colors hover:text-[#F5B400]">
                tcf@tcf.team
              </a>
            </p>
            <p>
              For Media Inquiries:{" "}
              <a href="mailto:blog@tcf.team" className="underline decoration-1 underline-offset-2 transition-colors hover:text-[#F5B400]">
                blog@tcf.team
              </a>
            </p>
            <p>2035 Sunset Lake Road Suite B2 Newark DE 19702</p>
          </address>
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-[15px] leading-6 text-[#8c8c8c]">
            {legal.map(([label, href]) => (
              <li key={label}>
                <Link href={href} className="transition-colors hover:text-[#F5B400]">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <button type="button" className="cursor-pointer transition-colors hover:text-[#F5B400]">
                Cookie settings
              </button>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative mt-1 text-[#8c8c8c] md:mt-10">
        <img src="/footer-wordmark.svg" alt="" width={1440} height={204} className="block h-auto w-full" />
        <p className="absolute inset-x-0 bottom-0 px-4 pb-4 text-center text-sm leading-normal sm:pb-7 sm:text-base">
          © 2026 TCF Team. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
