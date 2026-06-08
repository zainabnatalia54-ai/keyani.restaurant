import { motion } from "framer-motion";
import { Phone, MapPin, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SiTiktok, SiInstagram, SiFacebook } from "react-icons/si";

export default function Contact() {
  return (
    <div className="min-h-screen bg-background pt-24 pb-20">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h1 className="font-serif text-5xl font-bold text-foreground mb-4">Get in Touch</h1>
          <p className="text-muted-foreground text-lg max-w-xl mx-auto">
            Have a question, want to place a bulk order, or just want to say hello? We'd love to hear from you.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
            className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-serif text-2xl font-bold mb-6">Contact Information</h2>
            <ul className="space-y-6">
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">Aslam Market Branch</p>
                  <p className="text-muted-foreground">Aslam Market, Wah Cantt, Punjab</p>
                  <p className="text-primary font-medium mt-1">0302 5202020</p>
                </div>
              </li>
              <li className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-primary/15 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-primary" />
                </div>
                <div>
                  <p className="font-semibold text-foreground mb-1">GT Road Branch</p>
                  <p className="text-muted-foreground">GT Road, Wah Cantt, Punjab</p>
                  <p className="text-primary font-medium mt-1">0302 2264444</p>
                </div>
              </li>
            </ul>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.1 }}
            className="bg-card border border-border rounded-2xl p-8">
            <h2 className="font-serif text-2xl font-bold mb-6">Order on WhatsApp</h2>
            <p className="text-muted-foreground mb-6">
              The fastest way to place an order is directly via WhatsApp. Just tap below and send us your order.
            </p>
            <div className="space-y-3">
              <Button className="w-full h-12 font-semibold" onClick={() => window.open("https://wa.me/923025202020", "_blank")}>
                <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp — Aslam Market
              </Button>
              <Button variant="outline" className="w-full h-12 font-semibold" onClick={() => window.open("https://wa.me/923022264444", "_blank")}>
                <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp — GT Road
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Social */}
        <div className="bg-card border border-border rounded-2xl p-8 text-center">
          <h2 className="font-serif text-2xl font-bold mb-2">Follow Us</h2>
          <p className="text-muted-foreground mb-8">Stay up to date with daily specials, new dishes, and behind-the-scenes content.</p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://www.tiktok.com/@keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-background border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiTiktok className="h-5 w-5" /> TikTok
            </a>
            <a href="https://www.instagram.com/keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-background border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiInstagram className="h-5 w-5" /> Instagram
            </a>
            <a href="https://www.facebook.com/keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-background border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiFacebook className="h-5 w-5" /> Facebook
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
