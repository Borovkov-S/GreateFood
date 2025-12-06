import { Metadata } from "next";
import HomeContent from "./home-content";

export const metadata: Metadata = {
  title: "Рецепты",
};

export default function Home() {
  return <HomeContent />;
}
