import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const reviews = [
  { id: 1, name: "Raheem Arif", initial: "R", color: "bg-primary/20 text-primary", stars: 5, text: "Food was good\nBut tea ☕☕☕☕ was fantastic" },
  { id: 2, name: "Abdullah Tariq", initial: "A", color: "bg-accent/20 text-accent", stars: 5, text: "Best place for Nashta in Wah Cantt. Excellent service with food that never disappoints.\n\nI am confident that no one serves better Chanay, Nihari, Paye and Halwa Puri in Wah other than Keyani Aslam Market. Prices are a bit high considering its a place within the cantt but their food makes up for it." },
  { id: 3, name: "Hira Asad", initial: "H", color: "bg-primary/20 text-primary", stars: 5, text: "Such a hospitable environment... I often visit them ... The staff is friendly and food is delicious... They have separate halls for families and bachelors...the place is also spacious ♥️♥️" },
  { id: 4, name: "H M", initial: "H", color: "bg-accent/20 text-accent", stars: 5, text: "Excellent traditional food with reasonable price range. Must visit place." },
  { id: 5, name: "Jamal Rasheed", initial: "J", color: "bg-primary/20 text-primary", stars: 5, text: "They have good and economical food. Their vegetables curry was tasty." },
];

export default function Reviews() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <div className="inline-flex items-center justify-center p-4 bg-card rounded-full border border-border mb-6">
            <Star className="h-10 w-10 text-primary fill-primary" />
          </div>
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Customer Reviews</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Don't just take our word for it. Here's what our community has to say about their experience.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
          {reviews.map((review, i) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={i === reviews.length - 1 && reviews.length % 2 !== 0 ? "md:col-span-2 md:w-1/2 md:mx-auto" : ""}
            >
              <Card className="bg-card border-border h-full hover:border-primary/30 transition-colors">
                <CardContent className="p-8">
                  <div className="flex text-primary mb-6">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className={`h-5 w-5 ${idx < review.stars ? "fill-current" : "fill-transparent"}`} />
                    ))}
                  </div>
                  <p className="text-lg italic mb-8 text-foreground whitespace-pre-line">"{review.text}"</p>
                  <div className="flex items-center gap-4 mt-auto">
                    <div className={`w-14 h-14 rounded-full flex items-center justify-center font-bold text-2xl ${review.color}`}>
                      {review.initial}
                    </div>
                    <h5 className="font-bold text-lg font-serif">{review.name}</h5>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="text-center bg-card border border-border p-12 rounded-2xl">
          <h2 className="font-serif text-3xl font-bold mb-4">Had a great meal?</h2>
          <p className="text-muted-foreground mb-8 text-lg">We'd love to hear about your experience at Keyani Restaurant.</p>
          <Button size="lg" className="h-14 px-8 text-lg font-bold" onClick={() => window.open("https://maps.google.com", "_blank")}>
            Leave a Review on Google
          </Button>
        </div>
      </div>
    </div>
  );
}
