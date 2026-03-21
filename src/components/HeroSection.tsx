import profilePhoto from "@/assets/profile-pic.webp";
import {
  Download,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";

import algomindz from "@/assets/company-logo/algomindz.png";
import codemanbd from "@/assets/company-logo/codemanbd.png";
import dcastalia from "@/assets/company-logo/dcastalia.png";

const HeroSection = () => {
  const startYear = 2023;
  const currentYear = new Date().getFullYear();
  const yearsOfExp = currentYear - startYear;
  return (
    <section id="about" className="pt-24 md:pt-32 pb-16 md:pb-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-start">
          {/* Left Column - Profile */}
          <div className="animate-fade-up">
            <div className="w-32 h-32 md:w-40 md:h-40 rounded-2xl overflow-hidden mb-6 shadow-soft">
              <img
                src={profilePhoto}
                alt="Trishan Saha"
                className="w-full h-full object-cover"
              />
            </div>
            <h1 className="text-3xl md:text-4xl font-semibold text-foreground mb-3">
              I'm Trishan Saha
            </h1>
            <p className="text-muted-foreground text-lg mb-4">
              Full Stack Developer
            </p>

            {/* Contact Links */}
            <div className="flex flex-wrap gap-3">
              <a
                href="tel:+8801629803900"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-full bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Phone size={14} />
                +8801629803900
              </a>
              <a
                href="mailto:trishansaha43@gmail.com"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-full bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Mail size={14} />
                Email
              </a>
              <a
                href="https://github.com/TRISHAN00"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-full bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Github size={14} />
                GitHub
              </a>
              <a
                href="https://www.linkedin.com/in/devtrishansaha/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3 py-2 text-xs font-medium rounded-full bg-secondary text-secondary-foreground hover:bg-muted transition-colors"
              >
                <Linkedin size={14} />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Right Column - Content */}
          <div className="space-y-10">
            {/* Headline */}
            <div className="animate-fade-up animation-delay-100">
              <h2 className="text-2xl md:text-3xl lg:text-4xl font-semibold text-foreground leading-tight mb-4">
                Building Scalable Web Solutions with Modern Tech Stack
              </h2>
              <p className="text-muted-foreground mb-6">
                Results-driven Full Stack Developer with {yearsOfExp}+ years of
                professional experience, specializing in WordPress, React,
                Next.js, and modern JavaScript applications.
              </p>
              <div className="flex flex-wrap gap-3">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-sm font-medium rounded-full bg-foreground text-background hover:bg-foreground/90 transition-all duration-200 shadow-lg hover:shadow-foreground/10"
                >
                  Hire me
                </a>

                {/* NEW DOWNLOAD CV BUTTON */}
                <a
                  href="/resume.pdf" // Ensure your PDF is in the 'public' folder named resume.pdf
                  download="Trishan_Saha_CV.pdf"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-full bg-accent text-accent-foreground hover:opacity-90 transition-all duration-200"
                >
                  <Download size={16} />
                  Download CV
                </a>
              </div>
            </div>

            {/* Working Experience */}
            <div
              id="experience"
              className="animate-fade-up animation-delay-200"
            >
              <h3 className="text-sm font-medium text-muted-foreground mb-4">
                Professional Experience
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: algomindz,
                    role: "WordPress / Full Stack Developer",
                    company: "Algomindz",
                    period: "Jan 2026 - Present",
                    type: "Part-Time",
                    url: "https://algomindz.com", // Add your links here
                  },
                  {
                    icon: codemanbd,
                    role: "WordPress / Full Stack Developer",
                    company: "WebBattalion (CodemanBD)",
                    period: "Mar 2025 - Present",
                    type: "Part-Time, Freelance",
                    url: "https://codemanbd.com",
                  },
                  {
                    icon: dcastalia,
                    role: "Web Developer",
                    company: "Dcastalia Limited",
                    period: "Apr 2023 - Jan 2025",
                    type: "Full-Time",
                    url: "https://dcastalia.com",
                  },
                  {
                    icon: dcastalia,
                    role: "Web Developer Intern",
                    company: "Dcastalia Limited",
                    period: "Jan 2023 - Apr 2023",
                    type: "Internship",
                    url: "https://dcastalia.com",
                  },
                ].map((exp, index) => (
                  <a
                    key={index}
                    href={exp.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group relative flex items-center justify-between p-4 bg-card/40 backdrop-blur-sm rounded-2xl border border-border/50 hover:border-accent/50 hover:bg-accent/5 transition-all duration-300 ease-out shadow-sm hover:shadow-md block"
                  >
                    <div className="flex items-center gap-4">
                      {/* Logo Container */}
                      <div className="h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-white p-2 shadow-sm border border-border group-hover:scale-105 transition-transform duration-300">
                        <img
                          className="h-full w-full object-contain"
                          src={exp.icon}
                          alt={`${exp.company} logo`}
                        />
                      </div>

                      <div className="space-y-1">
                        <h4 className="text-sm md:text-base font-semibold text-foreground leading-none flex items-center gap-2">
                          {exp.role}
                          <ExternalLink className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-opacity text-accent" />
                        </h4>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                          <span className="text-xs font-medium text-muted-foreground">
                            {exp.company}
                          </span>
                          <span className="hidden sm:inline w-1 h-1 rounded-full bg-muted-foreground/30" />
                          <span className="text-[10px] px-2 py-0.5 rounded-full bg-accent/10 text-accent font-medium">
                            {exp.type}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Period Side */}
                    <div className="hidden sm:flex flex-col items-end gap-1">
                      <span className="text-xs font-medium text-muted-foreground group-hover:text-foreground transition-colors duration-300">
                        {exp.period}
                      </span>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Education */}
            <div className="animate-fade-up animation-delay-300">
              <h3 className="text-sm font-medium text-muted-foreground mb-4">
                Education
              </h3>
              <div className="p-4 bg-card rounded-xl border border-border hover-lift">
                <div className="flex items-center gap-3">
                  <span className="text-xl">🎓</span>
                  <div>
                    <p className="text-sm font-medium text-foreground">
                      Bachelor of Business Studies (BBS)
                    </p>
                    <p className="text-xs text-muted-foreground">
                      National University of Bangladesh — 2019
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
