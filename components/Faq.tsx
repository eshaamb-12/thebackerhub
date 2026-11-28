const faqs = [
  {
    q: "Which product categories do you specialize in?",
    a: "We specialize in innovative physical products across a wide range of categories, including consumer electronics, AI-powered devices and wearables, smart home technology, e-mobility, gadgets, maker and DIY products, home appliances, pet products, and fashion technology. We work with both emerging innovators and established brands bringing new products to market through Kickstarter and Indiegogo.",
  },
  {
    q: "What services are included in full campaign management?",
    a: `Full campaign management covers every stage of your crowdfunding launch, from initial research and strategy to pre-launch preparation, campaign marketing (launch and scaling), and post-campaign support.

Our services include:
• Strategy & Research: Market research, competitor analysis, audience profiling, product positioning, and campaign strategy.
• Campaign Development: Campaign page structure, copywriting, creative production, and video and photography direction.
• Pre-Launch Preparation: Pre-launch page creation, funnel setup, lead generation, email list preparation, and launch planning.
• Paid Advertising: Meta and Google ads, creative testing, retargeting, and campaign optimization.
• PR & Influencer Marketing: Journalist outreach, press releases, influencer mapping, partnerships, and content distribution.
• Social Media & Community Management: Social media management, VIP group setup, and community activation.
• Email Marketing: Email sequences, campaign announcements, and ongoing email coordination.
• Sales & Partnerships: B2B/B2C sales and cross-promotions.
• Campaign & Backer Management: Backer comment management, backer support, campaign optimization, stretch goal strategy, and rewards management.
• Post-Campaign Support: Backer surveys, late pledges, and pledge manager setup.

Your campaign is managed by a dedicated team of 10–12 experts led by a project manager, with all activities coordinated around your campaign goals`,
  },
  {
    q: "Do you offer pre-campaign and post-campaign support?",
    a: "Yes. We provide end-to-end support, from prelaunch preparation and strategy to campaign launch and scaling, as well as post-campaign activities. Our team helps you build early demand, execute and optimize your crowdfunding campaign, and maintain momentum after it ends. Post-campaign services include backer surveys, late pledges, and pledge manager setup, helping you make the most of your campaign beyond the funding stage.",
  },
  {
    q: "How far in advance of our launch should we engage your team?",
    a: "We recommend getting in touch approximately six months before your planned launch. This gives us time to validate your product, build an audience, test marketing strategies, and prepare your campaign for launch.",
  },
  {
    q: "What marketing budget should we allocate for our campaign?",
    a: "As a general guideline, you should allocate around 10–15% of your goal to marketing. For example, if you aim to raise $1 million, plan for a marketing budget of approximately $100,000–$150,000. However, actual results and budget requirements vary from campaign to campaign, depending on the product, target audience, and market conditions.",
  },
  {
    q: "What is your fee structure, and do you require an upfront retainer?",
    a: "We work on a commission-based model, with no upfront agency retainer. Your advertising and marketing budget is separate from our agency fee.",
  },
  {
    q: "Can we work with your team in Chinese?",
    a: "Yes. TCF has a dedicated Chinese-speaking team and an office in Shenzhen, China. You can communicate directly with our team in Chinese throughout the campaign, making collaboration and coordination easier at every stage.",
  },
];

export default function Faq() {
  return (
    <section id="faq" aria-labelledby="faq-heading" className="bg-[#f3f3f3] px-4 py-16 text-neutral-950 sm:px-6 min-[900px]:py-24">
      <style>{`
        .faq-item summary { list-style: none; }
        .faq-item summary::-webkit-details-marker { display: none; }
        .faq-item summary:focus-visible { outline: 2px solid #1a1a1a; outline-offset: 3px; }
        .faq-toggle { transition: transform .35s cubic-bezier(.2,.7,.2,1); }
        .faq-item summary:hover .faq-toggle { transform: rotate(90deg); }
        .faq-item[open] .faq-toggle { transform: rotate(45deg); }
        .faq-item { interpolate-size: allow-keywords; }
        .faq-item::details-content { block-size: 0; overflow: hidden; transition: block-size .4s cubic-bezier(.2,.7,.2,1), content-visibility .4s allow-discrete; }
        .faq-item[open]::details-content { block-size: auto; }
        @media (prefers-reduced-motion: reduce) {
          .faq-toggle, .faq-item::details-content { transition: none; }
        }
      `}</style>
      <div className="mx-auto grid max-w-[1200px] items-start gap-8 min-[900px]:grid-cols-[minmax(0,4fr)_minmax(0,8fr)] min-[900px]:gap-[88px]">
        <div className="min-[900px]:sticky min-[900px]:top-[100px]">
          <p className="text-[13px] font-medium tracking-[0.14em] text-[#8a8a8a] uppercase">FAQ</p>
          <h2
            id="faq-heading"
            className="mt-[18px] max-w-[12ch] text-[clamp(32px,3.4vw,48px)] leading-[1.08] font-medium tracking-[-0.015em] text-balance"
          >
            Questions creators ask before they start.
          </h2>
        </div>

        <div className="border-t border-black/10">
          {faqs.map((item, index) => (
            <details key={item.q} name="faq" className="faq-item border-b border-black/10" open={index === 0}>
              <summary className="grid cursor-pointer grid-cols-[32px_minmax(0,1fr)_36px] items-center gap-x-2.5 py-[22px] min-[900px]:grid-cols-[44px_minmax(0,1fr)_40px] min-[900px]:gap-x-3 min-[900px]:py-[26px]">
                <span className="text-[13px] font-medium tracking-[0.1em] text-[#8a8a8a] tabular-nums">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="text-[20px] leading-[1.22] font-medium tracking-[-0.005em] min-[900px]:text-[24px]">
                  {item.q}
                </span>
                <span className="faq-toggle grid size-9 place-items-center rounded-full bg-[#F5B400] text-neutral-950 min-[900px]:size-10">
                  <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden="true">
                    <path d="M8 2v12M2 8h12" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
                  </svg>
                </span>
              </summary>
              <div className="max-w-[68ch] pr-1 pb-6 pl-[42px] text-[16px] leading-[1.65] whitespace-pre-line text-[#4d4d4d] min-[900px]:pr-16 min-[900px]:pb-[30px] min-[900px]:pl-14 min-[900px]:text-[17px]">
                {item.a}
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
