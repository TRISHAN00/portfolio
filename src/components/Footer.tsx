import profilePhoto from "@/assets/profile-pic.webp";
import { Github, Linkedin, Mail, Phone } from "lucide-react";

const Footer = () => {
  return (
    <footer className="py-8 md:py-12 bg-foreground text-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Left - Profile */}
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full overflow-hidden">
              <img
                src={profilePhoto}
                alt="Trishan Saha"
                className="w-full h-full object-cover"
              />
            </div>
            <div className=" text-left">
              <p className="font-medium text-background">Trishan Saha</p>
              <p className="text-sm text-background/70">
                Full Stack Developer based
                <br className="hidden sm:block" />
                in Dhaka, Bangladesh.
              </p>
            </div>
          </div>

          {/* Center - Contact Links */}
          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="tel:+8801629803900"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <Phone size={16} />
              <span className="hidden sm:inline">+8801629803900</span>
            </a>
            <a
              href="mailto:trishansaha43@gmail.com"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <Mail size={16} />
              <span className="hidden sm:inline">trishansaha43@gmail.com</span>
            </a>
            <a
              href="https://github.com/TRISHAN00"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <Github size={16} />
            </a>
            <a
              href="https://www.linkedin.com/in/devtrishansaha/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-background/70 hover:text-background transition-colors"
            >
              <Linkedin size={16} />
            </a>
          </div>

          {/* Right - CTA */}
          <a
            href="mailto:trishansaha43@gmail.com"
            className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-full bg-background text-foreground hover:bg-background/90 transition-all duration-200"
          >
            Hire me
          </a>
        </div>

        <div className="mt-8 pt-6 border-t border-background/10 text-center">
          <p className="text-xs text-background/50">
            © {new Date().getFullYear()} Trishan Saha. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
