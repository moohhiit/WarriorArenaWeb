import { motion } from "framer-motion";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../Global/card';
import { Badge } from "lucide-react";
import { Button } from "../Global/Button";

// 🔥 Animation Variants
const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, delay },
});

// 🔥 Helper for badge styling
const getBadgeClass = (status: string) => {
  switch (status) {
    case "Live":
      return "bg-green-500 text-white";
    case "Registration Open":
      return "bg-primary text-black";
    default:
      return "bg-gray-500 text-white";
  }
};

const FeaturedTournaments = ({ featuredTournaments, setCurrentPage }: any) => {
  return (
    <section className="py-20 bg-black">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Heading */}
        <motion.div {...fadeUp()} className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            <span className="bg-gradient-to-r from-primary to-yellow-400 bg-clip-text text-transparent">
              Featured Tournaments
            </span>
          </h2>
          <p className="text-xl text-muted-foreground">
            Compete in the biggest tournaments and win amazing prizes
          </p>
        </motion.div>

        {/* Tournament Cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featuredTournaments.map((tournament: any, index: number) => (
            <motion.div
              key={tournament.id}
              {...fadeUp(index * 0.2)}
              whileHover={{ y: -5 }}
              className="group"
            >
              <Card className="bg-gradient-to-br from-card to-gray-900 border-primary/20 hover:border-primary/40 transition-all duration-300 overflow-hidden">

                {/* Image & Badge */}
                <div className="relative h-48 overflow-hidden">
                  {/* <ImageWithFallback
                    src={`https://images.unsplash.com/800x600/?${tournament.image}`}
                    alt={tournament.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  /> */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <Badge className={`absolute top-4 right-4 ${getBadgeClass(tournament.status)}`}>
                    {tournament.status}
                  </Badge>
                </div>

                {/* Card Content */}
                <CardHeader>
                  <CardTitle className="text-primary group-hover:text-yellow-400 transition-colors">
                    {tournament.title}
                  </CardTitle>
                  <CardDescription className="text-muted-foreground">
                    {tournament.game}
                  </CardDescription>
                </CardHeader>

                <CardContent>
                  <div className="space-y-3">
                    {[
                      { label: "Prize Pool", value: tournament.prize, highlight: true },
                      { label: "Participants", value: tournament.participants },
                      { label: "Date", value: tournament.date },
                    ].map(({ label, value, highlight }) => (
                      <div key={label} className="flex items-center justify-between">
                        <span className="text-sm text-muted-foreground">{label}</span>
                        <span className={`font-bold ${highlight ? "text-primary" : ""}`}>
                          {value}
                        </span>
                      </div>
                    ))}

                    <Button
                      onClick={() => setCurrentPage("tournaments")}
                      className="w-full mt-4 bg-gradient-to-r from-primary/20 to-primary/10 hover:from-primary/30 hover:to-primary/20 border border-primary/30 text-primary"
                      variant="outline"
                    >
                      View Details
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedTournaments;
