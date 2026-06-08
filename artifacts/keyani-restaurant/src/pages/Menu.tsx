import { useState } from "react";
import { motion } from "framer-motion";
import { menuData } from "@/data/menuData";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { ShoppingCart } from "lucide-react";
import { MenuItem } from "@/data/menuData";

export default function Menu() {
  const [activeCategory, setActiveCategory] = useState("all");
  const { addItem } = useCart();
  const { toast } = useToast();

  const handleAdd = (item: MenuItem) => {
    addItem(item);
    toast({ title: "Added to cart", description: `${item.name} added to your order.`, duration: 1500 });
  };

  const categories = [{ id: "all", emoji: "🍽️", name: "All" }, ...menuData];
  const displayData = activeCategory === "all" ? menuData : menuData.filter(c => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Our Menu</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Authentic Pakistani cuisine prepared fresh daily using time-honoured recipes.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-3 overflow-x-auto pb-4 mb-12 scrollbar-hide">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium border transition-all ${
                activeCategory === cat.id
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-card border-border text-foreground hover:border-primary/50"
              }`}
            >
              {cat.emoji} {cat.name}
            </button>
          ))}
        </div>

        {/* Menu Sections */}
        {displayData.map((category) => (
          <div key={category.id} className="mb-16">
            <h2 className="font-serif text-3xl font-bold text-foreground mb-8 flex items-center gap-3">
              <span>{category.emoji}</span>
              <span>{category.name}</span>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.04 }}
                  className="bg-card border border-border rounded-2xl overflow-hidden hover:border-primary/40 transition-colors group"
                >
                  {item.image && (
                    <div className="h-48 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  <div className="p-5">
                    <h3 className="font-serif font-bold text-lg mb-1 text-foreground">{item.name}</h3>
                    <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{item.description}</p>
                    <div className="flex items-center justify-between">
                      <div>
                        <span className="text-primary font-bold text-lg">Rs. {item.price}</span>
                        {item.halfPrice && (
                          <span className="text-muted-foreground text-sm ml-2">/ Half Rs. {item.halfPrice}</span>
                        )}
                      </div>
                      <Button size="sm" onClick={() => handleAdd(item)} className="h-9">
                        <ShoppingCart className="h-4 w-4 mr-1" /> Add
                      </Button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
