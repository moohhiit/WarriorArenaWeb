import { useMemo } from "react";
import { motion } from "framer-motion";
import { Zap, ArrowRight, Trophy, Download, Smartphone } from "lucide-react";
import { Button } from "../Global/Button";

// Precompute once outside render
const FLOATING_PARTICLE_COUNT = 20;
const BACKGROUND_ELEMENT_COUNT = 15;

export default function HeroSection({
  heroRef,
  springHeroY,
  springHeroScale,
  heroOpacity,
  typedText,
  setCurrentPage,
  handleDownload,
  isDownloading,
  downloadProgress,
  containerVariants,
  itemVariants,
}: any) {
  // Generate random positions/sizes ONCE
  const backgroundElements = useMemo(() => {
    return Array.from({ length: BACKGROUND_ELEMENT_COUNT }, () => ({
      x: Math.random() * (typeof window !== "undefined" ? window.innerWidth : 1200),
      y: Math.random() * (typeof window !== "undefined" ? window.innerHeight : 800),
      scale: Math.random() * 0.5 + 0.5,
      opacity: Math.random() * 0.4 + 0.1,
      duration: Math.random() * 15 + 10,
      delay: Math.random() * 5,
      xShift: Math.random() * 100 - 50,
      scaleShift: Math.random() * 0.3 + 0.7,
    }));
  }, []);

  const floatingParticles = useMemo(() => {
    return Array.from({ length: FLOATING_PARTICLE_COUNT }, () => ({
      left: `${Math.random() * 100}%`,
      delay: Math.random() * 3,
    }));
  }, []);

  return (
    <motion.section
      ref={heroRef}
      style={{ y: springHeroY, scale: springHeroScale }}
      className="relative overflow-hidden bg-gradient-to-br from-black via-gray-900 to-black min-h-screen flex items-center"
    >
      <motion.div
        style={{ opacity: heroOpacity }}
        className="absolute inset-0 bg-gradient-to-r from-primary/10 via-transparent to-primary/10"
      />

      {/* Background Elements */}
      <div className="absolute inset-0">
        {backgroundElements.map((el, i) => (
          <motion.div
            key={i}
            initial={{
              x: el.x,
              y: el.y,
              scale: el.scale,
              opacity: 0,
            }}
            animate={{
              y: [null, -100, null],
              x: [null, el.xShift, null],
              scale: [null, el.scaleShift, null],
              opacity: [0, el.opacity, 0],
              rotate: [0, 360],
            }}
            transition={{
              duration: el.duration,
              repeat: Infinity,
              delay: el.delay,
              ease: "linear",
            }}
            className="absolute w-1 h-1 bg-primary/40 rounded-full"
          />
        ))}

        {/* Organic Blobs */}
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.05, 0.2, 0.05],
            rotate: [0, 180, 360],
            x: [0, 50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/20 organic-blob blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1.4, 1, 1.4],
            opacity: [0.1, 0.05, 0.1],
            rotate: [360, 180, 0],
            x: [0, -30, 0],
            y: [0, 40, 0],
          }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 7,
          }}
          className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-primary/15 organic-blob blur-3xl"
        />
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.03, 0.08, 0.03],
            rotate: [0, -90, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 3,
          }}
          className="absolute top-1/2 left-1/6 w-48 h-48 bg-yellow-500/10 organic-blob blur-2xl"
        />
      </div>

      {/* Main Content */}
      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 text-center px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto"
      >
        <motion.h1
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 text-glow"
          whileHover={{
            scale: 1.02,
            textShadow:
              "0 0 30px rgba(255, 215, 0, 0.8), 0 0 60px rgba(255, 215, 0, 0.4)",
          }}
          transition={{ type: "spring", stiffness: 300, damping: 20 }}
        >
          <span className="bg-gradient-to-r from-primary via-yellow-400 to-primary bg-clip-text text-transparent animate-gradient-shift inline-block">
            WarriorArena
          </span>
        </motion.h1>

        <motion.div
          variants={itemVariants}
          className="text-xl md:text-2xl text-muted-foreground mb-12 max-w-4xl mx-auto leading-relaxed"
        >
          <span className="inline-block">
            {typedText}
            <motion.span
              animate={{ opacity: [1, 0] }}
              transition={{ duration: 0.8, repeat: Infinity }}
              className="inline-block w-0.5 h-7 bg-primary ml-1 align-middle"
            />
          </span>
        </motion.div>

        {/* Buttons */}
        <motion.div
          variants={itemVariants}
          className="flex flex-col sm:flex-row gap-6 justify-center items-center"
        >
          {/* Enter Tournament */}
          <AnimatedButton
            onClick={() => setCurrentPage("tournaments")}
            text="Enter Tournament"
            icon={<Zap className="w-6 h-6 mr-2" />}
            rightIcon={<ArrowRight className="w-5 h-5 ml-2" />}
            gradient="from-primary to-yellow-500"
          />

          {/* Leaderboards */}
          <AnimatedButton
            onClick={() => setCurrentPage("leaderboards")}
            text="View Leaderboards"
            icon={<Trophy className="w-6 h-6 mr-2" />}
            outline
          />

          {/* Download App */}
          <AnimatedButton
            onClick={handleDownload}
            text={
              isDownloading
                ? `Downloading... ${Math.round(downloadProgress)}%`
                : "Download App"
            }
            icon={
              isDownloading ? (
                <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2" />
              ) : (
                <Download className="w-6 h-6 mr-2" />
              )
            }
            rightIcon={!isDownloading && <Smartphone className="w-5 h-5 ml-2" />}
            gradient="from-green-600 to-emerald-500"
            isDownloading={isDownloading}
            downloadProgress={downloadProgress}
          />
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 3, duration: 1.2, ease: "easeOut" }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-7 h-14 border-2 border-primary/60 rounded-full flex justify-center relative overflow-hidden group cursor-pointer"
          whileHover={{ scale: 1.1, borderColor: "rgba(255, 215, 0, 1)" }}
        >
          <motion.div
            animate={{
              y: [0, 24, 0],
              opacity: [0, 1, 0],
              scale: [0.8, 1, 0.8],
            }}
            transition={{ duration: 3, repeat: Infinity, delay: 0.5 }}
            className="w-1.5 h-5 bg-gradient-to-b from-primary to-yellow-400 rounded-full mt-2 animate-glow-pulse"
          />
        </motion.div>
      </motion.div>

      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {floatingParticles.map((p, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 bg-primary/30 rounded-full"
            animate={{ y: [-20, -100], opacity: [0, 1, 0] }}
            transition={{ duration: 3, repeat: Infinity, delay: p.delay }}
            style={{ left: p.left, top: "100%" }}
          />
        ))}
      </div>
    </motion.section>
  );
}

// Small helper button component to reduce repetition
function AnimatedButton({
  onClick,
  text,
  icon,
  rightIcon,
  gradient,
  outline,
  isDownloading,
  downloadProgress,
}: any) {
  return (
    <motion.div
      whileHover={{
        scale: 1.05,
        y: -10,
        boxShadow: outline
          ? "0 25px 50px rgba(255, 215, 0, 0.2)"
          : "0 25px 50px rgba(255, 215, 0, 0.4)",
        filter: !outline ? "brightness(1.1)" : undefined,
      }}
      whileTap={{ scale: 0.95 }}
      transition={{ type: "spring", stiffness: 400, damping: 17 }}
      className="magnetic-button"
    >
      <Button
        onClick={onClick}
        disabled={isDownloading}
        size="lg"
        variant={outline ? "outline" : undefined}
        className={`px-10 py-5 rounded-xl font-medium text-lg card-hover-effect relative overflow-hidden group ${
          outline
            ? "border-primary/50 text-primary hover:bg-primary/10"
            : `bg-gradient-to-r ${gradient} text-black`
        }`}
      >
        {isDownloading && (
          <motion.div
            initial={{ width: "0%" }}
            animate={{ width: `${downloadProgress}%` }}
            className="absolute bottom-0 left-0 h-1 bg-white/50 z-20"
          />
        )}
        {icon}
        <span className="relative z-10">{text}</span>
        {rightIcon}
      </Button>
    </motion.div>
  );
}
