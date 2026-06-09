import { Link } from "wouter";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { menuData } from "@/data/menuData";
import { ArrowRight, Star, MapPin, ShoppingCart, CalendarDays } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";

import chickenTikkaImg from "@assets/82088dda-484a-4de7-8748-6d3e617b8629_1781022896293.jpeg";
import chickenSeekhImg from "@assets/f66ba0d0-579e-4603-b4b8-dabb30a7101a_1781022896293.jpeg";
import chickenMalaiImg from "@assets/ba0890a0-85b5-41d2-8aee-dab6d74bbc92_1781022896293.jpeg";
import chickenCharghaImg from "@assets/8b060dd9-6721-4c41-bbf8-a32c2905ab76_1781022896293.jpeg";
import chickenBotiImg from "@assets/d74aeb64-e1e7-4390-a45d-424a4d0217d3_1781022896293.jpeg";
import beefTikkaImg from "@assets/bdbc10c6-6875-4316-9986-52d3002306c1_1781022896293.jpeg";
import chickenReshmiImg from "@assets/f0cf03e6-4e9c-4187-bbc9-2c50d19ce86a_1781022896293.jpeg";
import drinksPromoImg from "@assets/e0ceac84-9982-40e1-9553-9879bb2fdb80_1781022896293.jpeg";

const POPULAR_DISHES = [
  { name: "Chicken Tikka", image: chickenTikkaImg },
  { name: "Chicken Seekh Kabab", image: chickenSeekhImg },
  { name: "Chicken Malai Boti", image: chickenMalaiImg },
  { name: "Chicken Chargha", image: chickenCharghaImg },
  { name: "Chicken Boti", image: chickenBotiImg },
  { name: "Beef Tikka", image: beefTikkaImg },
  { name: "Chicken Reshmi Kabab", image: chickenReshmiImg },
];

const DAILY_DISHES = [
  {
    id: "dotd-nihari",
    name: "Beef Nihari",
    description: "Our most-requested morning dish. Beef shank slow-cooked overnight in a rich, deeply spiced bone broth — served with naan and fresh ginger. The dish that built Keyani's name.",
    price: 720,
    halfPrice: 410,
    tag: "Morning Classic",
  },
  {
    id: "dotd-kabli-pulao",
    name: "Kabli Pulao",
    description: "Authentic Afghan-style rice layered with slow-cooked mutton, sweet carrots, and raisins — fragrant with whole spices and saffron. A dish that travels well beyond borders.",
    price: 1100,
    halfPrice: 550,
    tag: "Frontier Specialty",
  },
  {
    id: "dotd-chicken-white-karahi",
    name: "Chicken Boneless White Karahi",
    description: "Tender boneless chicken cooked in a creamy white karahi — mild, aromatic, and rich. Made with fresh cream, green chillies, and whole spices. A lighter, fragrant alternative to the classic red karahi.",
    price: 3290,
    halfPrice: 1690,
    tag: "House Favourite",
  },
];

export default function Home() {
  const { addItem } = useCart();
  const { toast } = useToast();

  const dayIndex = Math.floor(Date.now() / 86400000) % DAILY_DISHES.length;
  const dishOfTheDay = DAILY_DISHES[dayIndex];

  const handleAddDish = (size: "full" | "half") => {
    const item = {
      ...dishOfTheDay,
      price: size === "full" ? dishOfTheDay.price : dishOfTheDay.halfPrice!,
      name: `${dishOfTheDay.name} (${size === "full" ? "Full" : "Half"})`,
      id: `${dishOfTheDay.id}-${size}`,
    };
    addItem(item);
    toast({ title: "Added to cart", description: `${item.name} added to your order.`, duration: 2000 });
  };

  const nashtaItems = menuData.find((c) => c.id === "breakfast")?.items || [];

  return (
    <div className="w-full">

      {/* Hero */}
      <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0 bg-cover bg-center"
          style={{ backgroundImage: `url(${chickenTikkaImg})` }} />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/80 via-black/60 to-background" />
        <div className="relative z-20 container mx-auto px-4 text-center">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-3xl mx-auto">
            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 drop-shadow-lg">
              Keyani <span className="text-primary">Restaurant</span>
            </h1>
            <p className="text-xl md:text-2xl text-gray-200 mb-10 font-light">
              Wah Cantt's Most-Loved Family Restaurant
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/menu">
                <Button size="lg" className="w-full sm:w-auto text-lg h-14 px-8 font-bold">View Menu</Button>
              </Link>
              <Button size="lg" variant="outline"
                className="w-full sm:w-auto text-lg h-14 px-8 font-bold border-white text-white hover:bg-white/10 hover:text-white"
                onClick={() => window.open("https://wa.me/923025202020", "_blank")}>
                Order via WhatsApp
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Dish of the Day */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-4">
              <CalendarDays className="h-4 w-4" />
              Dish of the Day
            </div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">{dishOfTheDay.name}</h2>
            <span className="inline-block bg-accent/20 text-accent font-medium px-3 py-1 rounded-full text-sm">
              {dishOfTheDay.tag}
            </span>
          </div>
          <motion.div key={dishOfTheDay.id} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="max-w-3xl mx-auto">
            <Card className="overflow-hidden border-border bg-card">
              <CardContent className="p-8 md:p-12 flex flex-col items-center text-center">
                <p className="text-muted-foreground text-lg leading-relaxed mb-8 max-w-xl">{dishOfTheDay.description}</p>
                <div className="flex items-center gap-6 mb-8">
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Full</p>
                    <p className="text-primary font-bold text-2xl">Rs. {dishOfTheDay.price}</p>
                  </div>
                  <div className="w-px h-10 bg-border" />
                  <div className="text-center">
                    <p className="text-xs text-muted-foreground uppercase tracking-widest mb-1">Half</p>
                    <p className="text-accent font-bold text-2xl">Rs. {dishOfTheDay.halfPrice}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <Button onClick={() => handleAddDish("full")} className="font-semibold h-12 px-6">
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add Full
                  </Button>
                  <Button onClick={() => handleAddDish("half")} variant="outline" className="font-semibold h-12 px-6 border-primary text-primary hover:bg-primary hover:text-primary-foreground">
                    <ShoppingCart className="mr-2 h-4 w-4" /> Add Half
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* Morning Nashta */}
      <section className="py-24 bg-card border-y border-border overflow-hidden">
        <div className="container mx-auto px-4">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="font-serif text-4xl font-bold text-foreground mb-2">Morning Nashta</h2>
              <p className="text-muted-foreground">The tradition that started it all.</p>
            </div>
            <Link href="/menu" className="hidden md:flex items-center text-primary font-medium hover:underline">
              See full menu <ArrowRight className="ml-1 h-4 w-4" />
            </Link>
          </div>
          <div className="flex overflow-x-auto pb-8 -mx-4 px-4 gap-6 snap-x snap-mandatory scrollbar-hide">
            {nashtaItems.map((item) => (
              <div key={item.id} className="min-w-[280px] md:min-w-[320px] snap-center">
                <div className="rounded-2xl overflow-hidden bg-background border border-border p-5">
                  <h4 className="font-serif text-xl font-bold mb-1">{item.name}</h4>
                  <p className="text-primary font-bold mb-3">Rs. {item.price}</p>
                  <p className="text-sm text-muted-foreground line-clamp-2">{item.description}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 md:hidden text-center">
            <Link href="/menu"><Button variant="outline" className="w-full">View Full Menu</Button></Link>
          </div>
        </div>
      </section>

      {/* Popular Dishes */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12">
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-4">⭐ Most Ordered</div>
            <h2 className="font-serif text-4xl md:text-5xl font-bold text-foreground mb-3">Popular Dishes</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Our most-loved dishes — ordered again and again by families across Wah Cantt.</p>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
            {POPULAR_DISHES.map((dish, i) => (
              <motion.div key={dish.name} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.07 }}>
                <Link href="/menu">
                  <div className="rounded-2xl overflow-hidden border border-border bg-card group cursor-pointer hover:border-primary/50 transition-colors">
                    <div className="relative h-44 md:h-52 overflow-hidden">
                      <img src={dish.image} alt={dish.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                      <div className="absolute top-2 left-2">
                        <span className="bg-primary text-primary-foreground text-xs font-bold px-2.5 py-1 rounded-full shadow">Popular</span>
                      </div>
                    </div>
                    <div className="p-3 md:p-4">
                      <h3 className="font-serif font-bold text-sm md:text-base leading-tight">{dish.name}</h3>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link href="/menu">
              <Button size="lg" variant="outline" className="h-12 px-8 font-semibold">
                View Full Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Signature Drinks Promo */}
      <section className="py-0 bg-card border-y border-border overflow-hidden">
        <div className="grid grid-cols-1 md:grid-cols-2">
          <div className="relative h-80 md:h-auto overflow-hidden">
            <img src={drinksPromoImg} alt="Keyani Signature Drinks" className="w-full h-full object-cover" />
          </div>
          <div className="p-10 md:p-16 flex flex-col justify-center">
            <div className="inline-flex items-center gap-2 bg-primary/15 text-primary font-semibold px-4 py-1.5 rounded-full text-sm mb-6 w-fit">
              🥤 Now Available
            </div>
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">
              Refreshing Sips of Joy
            </h2>
            <p className="text-muted-foreground text-lg mb-8">
              Three flavours. One perfect escape. Try our signature drinks — <span className="text-primary font-semibold">Ocean Bliss</span>, <span className="text-primary font-semibold">Citrus Twist</span>, and <span className="text-primary font-semibold">Strawberry Mist</span>.
            </p>
            <Link href="/menu">
              <Button size="lg" className="h-12 px-8 font-semibold w-fit">
                See Full Drinks Menu <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-serif text-4xl font-bold text-foreground mb-4">What Our Guests Say</h2>
            <div className="flex justify-center gap-1 mb-4">
              {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-6 w-6 fill-primary text-primary" />)}
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { initial: "R", color: "bg-primary/20 text-primary", name: "Raheem Arif", text: "Food was good — but tea ☕☕☕☕ was fantastic" },
              { initial: "A", color: "bg-accent/20 text-accent", name: "Abdullah Tariq", text: "Best place for Nashta in Wah Cantt. Excellent service with food that never disappoints." },
              { initial: "H", color: "bg-primary/20 text-primary", name: "Hira Asad", text: "Such a hospitable environment. Staff is friendly and food is delicious. Separate halls for families and bachelors ♥️" },
            ].map((r) => (
              <Card key={r.name} className="bg-card border-border p-8">
                <p className="text-lg italic mb-6">"{r.text}"</p>
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-full ${r.color} flex items-center justify-center font-bold text-xl`}>{r.initial}</div>
                  <div>
                    <h5 className="font-bold">{r.name}</h5>
                    <div className="flex text-primary">
                      {[1, 2, 3, 4, 5].map((i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Link href="/reviews"><Button variant="outline" size="lg">Read More Reviews</Button></Link>
          </div>
        </div>
      </section>

      {/* Visit Us */}
      <section className="py-24 bg-card border-t border-border">
        <div className="container mx-auto px-4 text-center">
          <h2 className="font-serif text-4xl font-bold text-foreground mb-12">Visit Us</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div className="flex flex-col items-center p-8 bg-background rounded-2xl border border-border">
              <MapPin className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-2">Aslam Market</h3>
              <p className="text-primary">0302 5202020</p>
            </div>
            <div className="flex flex-col items-center p-8 bg-background rounded-2xl border border-border">
              <MapPin className="h-10 w-10 text-primary mb-4" />
              <h3 className="font-serif text-2xl font-bold mb-2">GT Road</h3>
              <p className="text-primary">0302 2264444</p>
            </div>
          </div>
          <div className="mt-12">
            <Link href="/locations"><Button size="lg">View Maps & Details</Button></Link>
          </div>
        </div>
      </section>

    </div>
  );
}
