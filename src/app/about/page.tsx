import Title from "@/src/components/common/title";
import { siteConfig } from "@/src/config/site.config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: siteConfig.aboutPage.title,
  description: siteConfig.aboutPage.description,
};

function AboutPage() {
  return (
    <div>
      <Title>О нас</Title>
    </div>
  );
}

export default AboutPage;
