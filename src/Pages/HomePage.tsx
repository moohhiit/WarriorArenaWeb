import { useEffect, useRef, useState } from "react";
import HeroSection from "../Components/Home/HeroSection";
import StatsSection from "../Components/Home/StatsSection";
import { featuredTournaments, stats } from "../Data";
import FeaturedTournaments from "../Components/Home/FeaturedTournaments";
import PopularGames from "../Components/Home/PopularGames";
import PlayerSpotlight from "../Components/Home/PlayerSpotlight";
import CTASection from "../Components/Home/CTASection";
interface HomePageProps {
  setCurrentPage: (page: string) => void;
}
export const HomePage: React.FC<HomePageProps> = ({ setCurrentPage }) => {
  const containerRef = useRef(null);
  const [typedText, setTypedText] = useState('');

  const fullText = 'Where Legends Are Born';


  const [isDownloading, setIsDownloading] = useState(false);
  const [downloadProgress, setDownloadProgress] = useState(0);


  function handleDownloadClick() {
    setIsDownloading(true);
    const apkUrl = 'https://github.com/moohhiit/_apk/releases/download/wr-ar-v2/WarriorArena.apk';

    const progressInterval = setInterval(() => {
      setDownloadProgress(prev => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setIsDownloading(false);

          // Trigger download directly
          window.location.href = apkUrl;

          return 100;
        }
        return Math.min(prev + Math.random() * 15 + 5, 100);
      });
    }, 200);
  }

  useEffect(() => {
    let i = 0;
    const timer = setInterval(() => {
      if (i < fullText.length) {
        setTypedText(fullText.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 100);

    return () => clearInterval(timer);
  }, []);
  return (
    <div ref={containerRef} className="min-h-screen pt-16">
      <HeroSection typedText={typedText} isDownloading={isDownloading} handleDownload={handleDownloadClick} downloadProgress={downloadProgress} />
      <StatsSection stats={stats} />
      <FeaturedTournaments featuredTournaments={featuredTournaments} />
      <PopularGames />
      <PlayerSpotlight />
      <CTASection setCurrentPage={setCurrentPage} />
    </div>
  )
}
