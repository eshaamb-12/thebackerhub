import Header from "@/components/Header";
import HomeBanner from "@/components/HomeBanner";
import ProjectSlider from "@/components/ProjectSlider";
import Recognition from "@/components/Recognition";
import RaiseChart from "@/components/RaiseChart";
import CampaignGrid from "@/components/CampaignGrid";
import WhatWeOffer from "@/components/WhatWeOffer";
import PartnerReviews from "@/components/PartnerReviews";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HomeBanner />
        <ProjectSlider />
        <Recognition />
        <RaiseChart />
        <CampaignGrid />
        <WhatWeOffer />
        <PartnerReviews />
      </main>
    </>
  );
}
