import { Link } from "wouter";
import { MapPin, Phone } from "lucide-react";
import { SiTiktok, SiInstagram, SiFacebook } from "react-icons/si";
import logoImg from "@assets/IMG_8126_1781023001726.jpeg";

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="border-b border-border py-10 bg-background">
        <div className="container mx-auto px-4 text-center">
          <p className="text-muted-foreground text-sm uppercase tracking-widest mb-3 font-medium">Follow Our Journey</p>
          <h3 className="font-serif text-2xl md:text-3xl font-bold text-foreground mb-2">
            Find Us on TikTok & Instagram
          </h3>
          <p className="text-muted-foreground mb-8 max-w-md mx-auto">
            Behind-the-scenes kitchen clips, fresh daily specials, and a whole lot of food — follow along.
          </p>
          <div className="flex justify-center gap-4 flex-wrap">
            <a href="https://www.tiktok.com/@keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-card border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiTiktok className="h-5 w-5" /> TikTok
            </a>
            <a href="https://www.instagram.com/keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-card border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiInstagram className="h-5 w-5" /> Instagram
            </a>
            <a href="https://www.facebook.com/keyanirestaurant" target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2.5 bg-card border border-border hover:border-primary hover:text-primary text-foreground font-semibold px-6 py-3 rounded-full transition-all duration-200 hover:scale-105">
              <SiFacebook className="h-5 w-5" /> Facebook
            </a>
          </div>
        </div>
      </div>

      <div className="pt-16 pb-8">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
            <div className="col-span-1">
              <Link href="/" className="flex items-center gap-2.5 mb-4">
                <img src={logoImg} alt="Keyani Logo" className="h-11 w-11 rounded-full object-cover" />
                <span className="font-serif text-2xl font-bold text-primary tracking-wide">Keyani</span>
              </Link>
              <p className="text-muted-foreground mb-6">
                Wah Cantt's most-loved family restaurant. Serving fresh, authentic Pakistani cuisine since 1985.
              </p>
              <div className="flex space-x-4">
                <a href="https://www.tiktok.com/@keyanirestaurant" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiTiktok className="h-5 w-5" />
                </a>
                <a href="https://www.instagram.com/keyanirestaurant" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiInstagram className="h-5 w-5" />
                </a>
                <a href="https://www.facebook.com/keyanirestaurant" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <SiFacebook className="h-5 w-5" />
                </a>
              </div>
            </div>

            <div>
              <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Locations</h4>
              <ul className="space-y-4">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">Aslam Market, Wah Cantt</span>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-primary shrink-0 mt-0.5" />
                  <span className="text-muted-foreground">GT Road, Wah Cantt</span>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-serif text-lg font-semibold mb-4 text-foreground">Contact</h4>
              <ul className="space-y-4">
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-muted-foreground">0302 5202020</span>
                </li>
                <li className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary shrink-0" />
                  <span className="text-muted-foreground">0302 2264444</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-border text-center space-y-1">
            <p className="text-muted-foreground text-sm">
              &copy; {new Date().getFullYear()} Keyani Restaurant. All Rights Reserved.
            </p>
            <p className="text-muted-foreground/50 text-xs">Designed & Developed by NZK</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
