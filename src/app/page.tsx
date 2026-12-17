import HomeHero from "@/components/home/HomeHero";
import { Intro, Services, Benefits, Areas, Social } from "@/components/home/HomeSections";

export default function Home() {
  return (
    <>
      <HomeHero />
      <Intro />
      <Services />
      <Benefits />
      <Areas />
      <Social />
    </>
  );
}
