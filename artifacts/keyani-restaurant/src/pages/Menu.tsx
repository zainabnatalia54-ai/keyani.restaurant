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
    if (item.price === 0) return;
    addItem(item);
    toast({ title: "Added to cart", description: `${item.name} added to your order.`, duration: 1500 });
  };

  const categories = [{ id: "all", emoji: "🍽️", name: "All" }, ...menuData];
  const displayData = activeCategory === "all" ? menuData : menuData.filter((c) => c.id === activeCategory);

  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="text-center mb-12">
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Our Menu</h1>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Authentic Pakistani cuisine prepared fresh daily using time-honoured recipes.
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 overflow-x-auto pb-4 mb-12 scrollbar-hide">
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
            <h2 className="font-serif text-3xl font-bold text-foreground mb-6 flex items-center gap-3 border-b border-border pb-4">
              <span>{category.emoji}</span>
              <span>{category.name}</span>
            </h2>
            <div className="flex flex-col gap-3">
              {category.items.map((item, i) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.03 }}
                  className="bg-card border border-border rounded-xl px-5 py-4 flex items-center justify-between gap-4 hover:border-primary/30 transition-colors"
                >
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <h3 className="font-serif font-semibold text-base text-foreground leading-tight">
                        {item.name}
                      </h3>
                      {item.note && (
                        <span className="text-xs bg-accent/20 text-accent font-medium px-2 py-0.5 rounded-full flex-shrink-0">
                          {item.note}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-snug">{item.description}</p>
                  </div>

                  <div className="flex items-center gap-3 flex-shrink-0">
                    <div className="text-right">
                      {item.price > 0 ? (
                        <>
                          <p className="text-primary font-bold text-base leading-tight">Rs. {item.price}</p>
                          {item.halfPrice && (
                            <p className="text-muted-foreground text-xs leading-tight">
                              Half Rs. {item.halfPrice}
                            </p>
                          )}
                        </>
                      ) : (
                        <p className="text-muted-foreground text-sm">Ask server</p>
                      )}
                    </div>
                    {item.price > 0 && (
                      <Button
                        size="icon"
                        variant="outline"
                        className="h-9 w-9 rounded-full border-primary/40 text-primary hover:bg-primary hover:text-primary-foreground flex-shrink-0"
                        onClick={() => handleAdd(item)}
                      >
                        <ShoppingCart className="h-4 w-4" />
                      </Button>
                    )}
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
