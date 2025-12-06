import { siteConfig } from "@/src/config/site.config";
import AddRecipePage from "./add-recipe-content";
import { Metadata } from "next";


export const metadata: Metadata = {
  title: siteConfig.aboutPage.title,
  description: siteConfig.aboutPage.description,
};

function Page() {
  return <AddRecipePage />;
}

export default Page;
