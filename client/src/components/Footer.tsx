import { Instagram, Linkedin, Twitter } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-[#2F3E46] text-[#FDFBF7] py-16">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="md:col-span-2 space-y-6">
            <h3 className="font-serif text-2xl">Dr. Maya Reynolds, PsyD</h3>
            <p className="text-white/70 max-w-sm leading-relaxed">
              Providing compassionate, trauma-informed care to help you heal from within. 
              A safe space for recovery, growth, and reclaiming your peace.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors text-white">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors text-white">
                <Linkedin size={18} />
              </a>
              <a href="#" className="p-2 bg-white/10 rounded-full hover:bg-primary transition-colors text-white">
                <Twitter size={18} />
              </a>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-lg text-primary">Contact</h4>
            <div className="space-y-3 text-white/80">
              <p>(503) 555-HEAL</p>
              <p>dr.reynolds@mayatherapy.com</p>
              <p>123 Wellness Blvd, Suite 400<br/>Portland, OR 97205</p>
            </div>
          </div>

          <div className="space-y-6">
            <h4 className="font-serif text-lg text-primary">Links</h4>
            <div className="flex flex-col gap-3 text-white/80">
              <a href="/#services" className="hover:text-primary transition-colors">Services</a>
              <a href="/#about" className="hover:text-primary transition-colors">About Me</a>
              <a href="/#office" className="hover:text-primary transition-colors">Our Office</a>
              <a href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/40 text-sm">
          <p>© {new Date().getFullYear()} Maya Reynolds Psychology. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
