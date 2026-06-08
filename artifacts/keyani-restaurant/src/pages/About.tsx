import { motion } from "framer-motion";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";

export default function About() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">

        {/* Hero */}
        <div className="text-center mb-20">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-primary font-semibold text-sm uppercase tracking-widest mb-3">Est. 1985</p>
            <h1 className="font-serif text-5xl md:text-6xl font-bold text-foreground mb-6">Our Story</h1>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
              Four decades of feeding families, building memories, and keeping the flavours of authentic Pakistani cuisine alive in Wah Cantt.
            </p>
          </motion.div>
        </div>

        {/* Story Sections */}
        <div className="space-y-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="rounded-2xl overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1544025162-d76694265947?w=800&q=80"
                alt="Keyani Restaurant kitchen"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Where It Began</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Keyani Restaurant was founded in 1985 in the heart of Aslam Market, Wah Cantt. What started as a small nashta spot quickly became the go-to morning destination for families, government officials, and workers alike.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                The founders' philosophy was simple — cook everything fresh, use the best ingredients, and never compromise on quality. That philosophy still drives every dish we serve today.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="md:order-2 rounded-2xl overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1563379091339-03246963d21f?w=800&q=80"
                alt="Keyani food"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="md:order-1">
              <h2 className="font-serif text-3xl font-bold mb-4">The Food We're Proud Of</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                From slow-cooked Beef Nihari that simmers overnight to our signature Chicken Makhni Karahi made from a decades-old family recipe — every dish tells a story.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                Our nashta remains legendary in the region. The Chanay, Halwa Puri, and Paye draw long queues every weekend morning, just as they did forty years ago.
              </p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center"
          >
            <div className="rounded-2xl overflow-hidden h-80">
              <img
                src="https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=800&q=80"
                alt="Keyani family"
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <h2 className="font-serif text-3xl font-bold mb-4">Growing With the Community</h2>
              <p className="text-muted-foreground leading-relaxed mb-4">
                Today, Keyani operates across two locations in Wah Cantt — Aslam Market and GT Road — each with dedicated family and bachelor halls to make every guest comfortable.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We've grown, but we haven't changed what matters. The same care, the same recipes, and the same warmth that made Keyani a household name in 1985 remain at the heart of everything we do.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Fresh Daily", desc: "Every dish is prepared fresh each morning. We never serve yesterday's food." },
            { title: "Family First", desc: "Dedicated family halls, warm service, and a welcoming atmosphere for everyone." },
            { title: "Authentic Recipes", desc: "Our recipes haven't changed since 1985. That's the whole point." },
          ].map((v) => (
            <div key={v.title} className="bg-card border border-border rounded-2xl p-8 text-center">
              <h3 className="font-serif text-xl font-bold mb-3 text-primary">{v.title}</h3>
              <p className="text-muted-foreground">{v.desc}</p>
            </div>
          ))}
        </div>

        <div className="text-center mt-16">
          <Link href="/menu">
            <Button size="lg" className="h-14 px-10 text-lg font-bold">Explore Our Menu</Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
