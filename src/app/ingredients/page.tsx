import Title from "@/src/components/common/title";
import { siteConfig } from "@/src/config/site.config";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: siteConfig.ingredientsPage.title,
  description: siteConfig.ingredientsPage.description,
};

function IngredientsPage() {
  return (
    <div>
      <Title>{siteConfig.ingredientsPage.title}</Title>
    </div>
  );
}

export default IngredientsPage;
