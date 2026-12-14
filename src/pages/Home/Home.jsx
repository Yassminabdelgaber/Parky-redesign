import Hero from "../../components/Hero/Hero.jsx";
import Story from "../../components/Story/Story.jsx";
import Features from "../../components/Features/Features.jsx";
import Partner from "../../components/Partner/Partner.jsx";
import DownloadApp from "../../components/DownloadApp/DownloadApp.jsx";

export default function Home() {
  return (
    <main>
      <Hero />
      <Story />
      <Features />
      <Partner />
      <DownloadApp />
    </main>
  );
}
