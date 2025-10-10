import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
} from "motion/react";
import { TournamentsPage } from "./Components/TournamentsPage";
import { Navigation } from "./Components/Navigation/Navigation";
import { HomePage } from "./Pages/HomePage";
import { TeamsPage } from "./Pages/TeamsPage";
import { LeaderboardsPage } from "./Pages/LeaderboardsPage";
import { AboutPage } from "./Pages/AboutPage";

export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const containerRef = useRef(null);




  

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage setCurrentPage={setCurrentPage} />;
      case "tournaments":
        return <TournamentsPage />;
      case "teams":
        return <TeamsPage />;
      case "leaderboards":
        return <LeaderboardsPage />;
      case "about":
        return <AboutPage setCurrentPage={setCurrentPage} />;
      default:
        return <HomePage setCurrentPage={setCurrentPage} />;
    }
  };

  return (
    <div
      ref={containerRef}
      className="min-h-screen bg-background overflow-x-hidden relative"
    >    

      {/* Navigation */}
      <motion.div
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{
          type: "spring",
          stiffness: 100,
          damping: 20,
          delay: 0.2,
        }}
      >
        <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />
      </motion.div>

      {/* Animated Page Transitions */}
      <AnimatePresence mode="wait">
        <motion.main
          key={currentPage}
          initial={{
            opacity: 0,
            y: 50,
            scale: 0.95,
            filter: "blur(10px)",
          }}
          animate={{
            opacity: 1,
            y: 0,
            scale: 1,
            filter: "blur(0px)",
          }}
          exit={{
            opacity: 0,
            y: -50,
            scale: 1.05,
            filter: "blur(5px)",
          }}
          transition={{
            duration: 0.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative z-10"
        >
          {renderPage()}
        </motion.main>
      </AnimatePresence>

      {/* Cursor Trail Effect */}
      
      
    </div>
  );
}
