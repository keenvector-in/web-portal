import { Seo } from "../../components/Seo";
import { site } from "../../config/site";
import { AutoReplies, Channels, Developers, FinalCta, Flow, Hero, ProductStory, Steps, TechProvider, UseCases, WebsiteBuilder } from "../../components/site/sections";

export function Home() {
  return (
    <>
      <Seo title="KeenVector — Multi-channel messaging for growing businesses" description={site.description} />
      <Hero />
      <Channels />
      <ProductStory />
      <Flow />
      <AutoReplies />
      <TechProvider />
      <UseCases />
      <WebsiteBuilder />
      <Developers />
      <Steps />
      <FinalCta />
    </>
  );
}
