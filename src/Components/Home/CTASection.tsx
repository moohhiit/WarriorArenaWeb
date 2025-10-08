import { motion } from "framer-motion";
import { Star, Users } from "lucide-react";
import { Button } from "../Global/Button";

const containerAnim = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
};

export default function CTASection({ setCurrentPage }: { setCurrentPage: (p: string) => void }) {
  // Common button classes
  const baseBtn = "px-8 py-4 rounded-xl font-medium text-lg";
  const primaryBtn =
    "bg-gradient-to-r from-primary to-yellow-500 hover:from-yellow-500 hover:to-primary text-black shadow-2xl shadow-primary/20";
  const outlineBtn = "border-primary/50 text-primary hover:bg-primary/10";

  return (
    <section className="py-20 bg-gradient-to-r from-primary/10 via-transparent to-primary/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          variants={containerAnim}
          initial="hidden"
          animate="visible"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Ready to <span className="text-primary">Dominate</span>?
          </h2>

          <p className="text-xl text-muted-foreground mb-8">
            Join thousands of players competing for glory and prizes in the world's
            premier gaming tournaments.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button
              onClick={() => setCurrentPage("tournaments")}
              size="lg"
              className={`${baseBtn} ${primaryBtn}`}
            >
              <Star className="w-5 h-5 mr-2" />
              Start Competing
            </Button>

            <Button
              onClick={() => setCurrentPage("teams")}
              variant="outline"
              size="lg"
              className={`${baseBtn} ${outlineBtn}`}
            >
              <Users className="w-5 h-5 mr-2" />
              Browse Teams
            </Button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
