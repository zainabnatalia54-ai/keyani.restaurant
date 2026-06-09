import { motion } from "framer-motion";
import { MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

const aslam_hours = [
  { day: "Mon – Sun", time: "7:00 am – 11:30 pm" },
];

const gt_hours = [
  { day: "Tue – Fri", time: "12:00 pm – 11:30 pm" },
  { day: "Sat – Sun", time: "7:00 am – 11:30 pm" },
  { day: "Monday", time: "12:00 pm – 12:00 am" },
];

const locations = [
  {
    name: "Aslam Market",
    address: "Aslam Market, Wah Cantt, Punjab, Pakistan",
    phone: "0302 5202020",
    hours: aslam_hours,
    mapUrl: "https://www.google.com/maps/search/Keyani+Restaurant+Aslam+Market+Wah+Cantt",
    description: "Our original location and birthplace of Keyani's legendary nashta — serving the community since 1985.",
    image: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=800&q=80",
  },
  {
    name: "GT Road",
    address: "GT Road, Wah Cantt, Punjab, Pakistan",
    phone: "0302 2264444",
    hours: gt_hours,
    mapUrl: "https://www.google.com/maps/search/Keyani+Restaurant+GT+Road+Wah+Cantt",
    description: "Our second branch on the main GT Road — same Keyani quality and hospitality, more convenient for commuters.",
    image: "https://images.unsplash.com/photo-1514190051997-0f6f39ca5cde?w=800&q=80",
  },
];

export default function Locations() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Our Locations</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Two locations across Wah Cantt, both serving the same authentic Keyani experience.
          </p>
        </div>

        <div className="space-y-12">
          {locations.map((loc, i) => (
            <motion.div
              key={loc.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="bg-card border border-border rounded-2xl overflow-hidden"
            >
              <div className="grid grid-cols-1 md:grid-cols-2">
                <div className="h-64 md:h-auto overflow-hidden">
                  <img src={loc.image} alt={loc.name} className="w-full h-full object-cover" />
                </div>
                <div className="p-8 md:p-10 flex flex-col justify-center">
                  <h2 className="font-serif text-3xl font-bold mb-2 text-foreground">
                    Keyani — {loc.name}
                  </h2>
                  <p className="text-muted-foreground mb-6">{loc.description}</p>

                  <ul className="space-y-4 mb-8">
                    <li className="flex items-start gap-3">
                      <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                      <span className="text-foreground">{loc.address}</span>
                    </li>
                    <li className="flex items-center gap-3">
                      <Phone className="h-5 w-5 text-primary shrink-0" />
                      <span className="text-foreground">{loc.phone}</span>
                    </li>
                  </ul>

                  {/* Hours table */}
                  <div className="bg-background border border-border rounded-xl px-5 py-4 mb-8">
                    <p className="text-xs uppercase tracking-widest text-muted-foreground font-semibold mb-3">Opening Hours</p>
                    <div className="divide-y divide-border">
                      {loc.hours.map((h) => (
                        <div key={h.day} className="flex justify-between items-center py-2 text-sm">
                          <span className="text-foreground font-medium">{h.day}</span>
                          <span className="text-primary font-semibold">{h.time}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button onClick={() => window.open(loc.mapUrl, "_blank")} className="w-full sm:w-auto">
                    Open in Google Maps
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
