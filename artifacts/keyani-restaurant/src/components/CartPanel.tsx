import { useCart } from "@/context/CartContext";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { Plus, Minus, Trash2 } from "lucide-react";
import { useState } from "react";

export function CartPanel() {
  const { items, removeItem, updateQuantity, totalPrice, isCartOpen, setIsCartOpen } = useCart();
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [orderType, setOrderType] = useState("delivery");

  const handleCheckout = () => {
    let message = `*New Order from Keyani Restaurant Website*\n\n`;
    items.forEach(item => {
      message += `${item.menuItem.name} x${item.quantity} — Rs.${item.menuItem.price * item.quantity}\n`;
    });
    message += `\n*Total: Rs.${totalPrice}*\n\n`;
    message += `Order Type: ${orderType}\n`;
    message += `Name: ${name}\n`;
    message += `Phone: ${phone}\n`;
    if (orderType === "delivery") message += `Address: ${address}\n`;

    const encodedMessage = encodeURIComponent(message);
    window.open(`https://wa.me/923025202020?text=${encodedMessage}`, "_blank");
    setIsCartOpen(false);
  };

  return (
    <Sheet open={isCartOpen} onOpenChange={setIsCartOpen}>
      <SheetContent className="w-full sm:max-w-md bg-card border-l-border flex flex-col h-[100dvh] p-0">
        <div className="p-6 border-b border-border flex items-center justify-between">
          <SheetTitle className="font-serif text-2xl text-primary">Your Order</SheetTitle>
        </div>

        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-6">
          {items.length === 0 ? (
            <div className="text-center text-muted-foreground my-10">
              <p>Your cart is empty.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {items.map((item) => (
                <div key={item.menuItem.id} className="flex gap-4 items-center bg-background p-3 rounded-lg border border-border">
                  <div className="flex-1">
                    <h4 className="font-serif font-semibold text-foreground">{item.menuItem.name}</h4>
                    <p className="text-sm text-muted-foreground">Rs. {item.menuItem.price}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity - 1)}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <span className="w-4 text-center text-sm">{item.quantity}</span>
                    <Button variant="outline" size="icon" className="h-8 w-8 rounded-full text-primary"
                      onClick={() => updateQuantity(item.menuItem.id, item.quantity + 1)}>
                      <Plus className="h-4 w-4" />
                    </Button>
                    <Button variant="ghost" size="icon" className="h-8 w-8 rounded-full text-destructive ml-2"
                      onClick={() => removeItem(item.menuItem.id)}>
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              ))}

              <div className="border-t border-border pt-4 mt-2">
                <div className="flex justify-between items-center text-lg font-bold">
                  <span>Total</span>
                  <span className="text-primary">Rs. {totalPrice}</span>
                </div>
              </div>

              <div className="flex flex-col gap-4 mt-6">
                <h3 className="font-serif text-xl border-b border-border pb-2">Checkout Details</h3>

                <RadioGroup value={orderType} onValueChange={setOrderType} className="flex gap-4">
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="delivery" id="delivery" />
                    <Label htmlFor="delivery">Delivery</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="pickup" id="pickup" />
                    <Label htmlFor="pickup">Pickup</Label>
                  </div>
                </RadioGroup>

                <div className="space-y-2">
                  <Label htmlFor="name">Name</Label>
                  <Input id="name" value={name} onChange={(e) => setName(e.target.value)} placeholder="Your full name" />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="0300 1234567" />
                </div>

                {orderType === "delivery" && (
                  <div className="space-y-2">
                    <Label htmlFor="address">Delivery Address</Label>
                    <Input id="address" value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Complete address in Wah Cantt" />
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6 border-t border-border bg-background">
            <p className="text-xs text-muted-foreground mb-4 text-center">Note: Cash on delivery only</p>
            <Button
              className="w-full font-bold h-12 text-lg"
              onClick={handleCheckout}
              disabled={!name || !phone || (orderType === "delivery" && !address)}
            >
              Order via WhatsApp
            </Button>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
