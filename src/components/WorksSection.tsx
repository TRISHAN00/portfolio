import { ExternalLink, Github } from "lucide-react";
import { useState } from "react";
import { Link } from "react-router-dom";

// Swiper Components and Styles
import { Autoplay, EffectFade, Navigation, Pagination } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import "swiper/css";
import "swiper/css/effect-fade";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Asset Imports

// RunRise Nation
import runRise01 from "@/assets/projects/runRise/1.jpg";
import runRise10 from "@/assets/projects/runRise/10.jpg";
import runRise11 from "@/assets/projects/runRise/11.jpg";
import runRise02 from "@/assets/projects/runRise/2.jpg";
import runRise03 from "@/assets/projects/runRise/3.jpg";
import runRise04 from "@/assets/projects/runRise/4.jpg";
import runRise05 from "@/assets/projects/runRise/5.jpg";
import runRise06 from "@/assets/projects/runRise/6.jpg";
import runRise07 from "@/assets/projects/runRise/7.jpg";
import runRise08 from "@/assets/projects/runRise/8.jpg";
import runRise09 from "@/assets/projects/runRise/9.jpg";

// Omera Gas One
import OmeraGasOne01 from "@/assets/projects/omeragasone/1.jpg";
import OmeraGasOne02 from "@/assets/projects/omeragasone/2.jpg";

// Tropical Homes
import TropicalHome01 from "@/assets/projects/tropicalHomes/1.jpg";
import TropicalHome02 from "@/assets/projects/tropicalHomes/2.jpg";
import TropicalHome03 from "@/assets/projects/tropicalHomes/3.jpg";
import TropicalHome04 from "@/assets/projects/tropicalHomes/4.jpg";
import TropicalHome05 from "@/assets/projects/tropicalHomes/5.jpg";

// GMQ
import GMQ01 from "@/assets/projects/gmq_au/1.jpg";
import GMQ02 from "@/assets/projects/gmq_au/2.jpg";
import GMQ03 from "@/assets/projects/gmq_au/3.jpg";
import GMQ04 from "@/assets/projects/gmq_au/4.jpg";

// Vape Dream Hub
import VapeDreamHub01 from "@/assets/projects/vapedreamhub/1.jpg";
import VapeDreamHub02 from "@/assets/projects/vapedreamhub/2.jpg";
import VapeDreamHub03 from "@/assets/projects/vapedreamhub/3.jpg";

// Triple Apparels
import TripleApparels01 from "@/assets/projects/TripleApparel/1.jpg";
import TripleApparels02 from "@/assets/projects/TripleApparel/2.jpg";
import TripleApparels03 from "@/assets/projects/TripleApparel/3.jpg";
import TripleApparels04 from "@/assets/projects/TripleApparel/4.jpg";

// The Muslin
import TheMuslin01 from "@/assets/projects/theMuslin/1.jpg";
import TheMuslin02 from "@/assets/projects/theMuslin/2.jpg";
import TheMuslin03 from "@/assets/projects/theMuslin/3.jpg";
import TheMuslin04 from "@/assets/projects/theMuslin/4.jpg";

// Credence Realtors
import credenceRealtors01 from "@/assets/projects/credenceRealtors/1.jpg";
import credenceRealtors02 from "@/assets/projects/credenceRealtors/2.jpg";
import credenceRealtors03 from "@/assets/projects/credenceRealtors/3.jpg";

// Hindu Mohajot
import BHMJ01 from "@/assets/projects/BHMJ/1.jpg";
import BHMJ02 from "@/assets/projects/BHMJ/2.jpg";
import BHMJ03 from "@/assets/projects/BHMJ/3.jpg";
import BHMJ04 from "@/assets/projects/BHMJ/4.jpg";

// Buildifyn
import Buildifyn01 from "@/assets/projects/buildifyn/1.jpg";
import Buildifyn02 from "@/assets/projects/buildifyn/2.jpg";
import Buildifyn03 from "@/assets/projects/buildifyn/3.jpg";

export const PROJECTS = [
  {
    title: "RunRise Nation",
    description:
      "A comprehensive event management and digital ticketing ecosystem designed for high-traffic athletic events.",
    url: "https://runrisenation.com/",
    images: [
      runRise01,
      runRise02,
      runRise03,
      runRise04,
      runRise05,
      runRise06,
      runRise07,
      runRise08,
      runRise09,
      runRise10,
      runRise11,
    ],
    tags: ["Next.js", "Node.js", "MERN", "REST API"],
    category: "Next Js",
  },
  {
    title: "Omera Gas One",
    description:
      "A high-performance LPG distribution platform featuring smooth UI interactions and robust CMS integration.",
    url: "https://omeragasone.com/",
    github: null,
    images: [OmeraGasOne01, OmeraGasOne02],
    tags: ["React", "GSAP", "Yii2", "PHP"],
    category: "React JS",
  },
  {
    title: "Tropical Homes",
    description:
      "A premium real estate portal focusing on immersive property browsing and seamless user experience.",
    url: "https://www.tropicalhomesltd.com/",
    github: null,
    images: [
      TropicalHome01,
      TropicalHome02,
      TropicalHome03,
      TropicalHome04,
      TropicalHome05,
    ],
    tags: ["Next.js", "GSAP", "Yii2", "Animation"],
    category: "Next Js",
  },
  {
    title: "GMQ Global Australia",
    description:
      "An educational consultancy platform facilitating international academic goals through a globally accessible cloud infrastructure.",
    url: "https://gmqglobal.com.au/",
    github: null,
    images: [GMQ01, GMQ02, GMQ03, GMQ04],
    tags: ["Next.js", "AWS", "Deployment"],
    category: "Next Js",
  },
  {
    title: "Vape Dream Hub",
    description:
      "A specialized e-commerce storefront featuring a fully bespoke WordPress theme tailored for the vaping industry.",
    url: "https://vapedreamhub.com/",
    github: null,
    images: [VapeDreamHub01, VapeDreamHub02, VapeDreamHub03],
    tags: ["WordPress", "WooCommerce", "PHP"],
    category: "WordPress",
  },
  {
    title: "Triple Apparels",
    description:
      "A digital showcase for a human-centric garment manufacturer, emphasizing innovation and comfort in couture.",
    url: "https://tripleapparels.com/",
    github: null,
    images: [
      TripleApparels01,
      TripleApparels02,
      TripleApparels03,
      TripleApparels04,
    ],
    tags: ["React", "AWS", "Cloud"],
    category: "React JS",
  },
  {
    title: "The Muslin BD",
    description:
      "A lifestyle brand platform dedicated to preserving and promoting the cultural heritage of Bangladeshi textiles.",
    url: "https://themuslinbd.com/",
    github: null,
    images: [TheMuslin01, TheMuslin02, TheMuslin03, TheMuslin04],
    tags: ["Bootstrap", "jQuery", "UI/UX"],
    category: "Bootstrap",
  },
  {
    title: "Hindu Mohajote BD",
    description:
      "A dynamic advocacy platform for a national social justice organization, designed to manage high-volume community news, executive leadership profiles, and legal protection resources.",
    url: "https://hindumohajotebd.org/",
    github: null,
    images: [BHMJ01, BHMJ02, BHMJ03, BHMJ04],
    tags: ["WordPress", "Dynamic CMS", "News Portal", "NGO Portfolio"],
    category: "WordPress",
  },
  {
    title: "Credence Realtors",
    description:
      "A high-end property portal built on the Houzez framework, featuring a customized Property Management System (PMS), advanced map-based search, and tailored lead capture workflows.",
    url: "https://credencerealtorsltd.com/", // Double-check the TLD (.com or .com.bd)
    github: null,
    images: [credenceRealtors01, credenceRealtors02, credenceRealtors03],
    tags: ["WordPress", "Houzez Theme", "Real Estate Engine", "Elementor"],
    category: "WordPress",
  },
  {
    title: "Buildifyn",
    description:
      "AI-Driven Frontend | Full-Stack MERN | Reliable Maintenance. Build faster at buildifyn.com",
    url: "https://www.buildifyn.com/", // Double-check the TLD (.com or .com.bd)
    github: null,
    images: [Buildifyn01, Buildifyn02, Buildifyn03],
    tags: ["React JS", "GSAP", "TypeScript"],
    category: "React JS",
  },
];
const filters = ["All", "React JS", "Next Js", "WordPress", "Bootstrap"];

const WorksSection = () => {
  const [activeFilter, setActiveFilter] = useState("All");

  const filtered =
    activeFilter === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeFilter);

  return (
    <section id="works" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-2xl mx-auto text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Highlighted Projects
          </h2>
          <p className="text-muted-foreground">
            Explore my latest work across various tech stacks.
          </p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2 mb-12">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-5 py-2 text-sm font-medium rounded-full border transition-all duration-300 ${
                activeFilter === filter
                  ? "bg-foreground text-background border-foreground shadow-md"
                  : "bg-transparent text-muted-foreground border-border hover:border-foreground/40"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {filtered.map((project, index) => (
            <div key={project.title} className="group flex flex-col">
              {/* SLIDER BLOCK */}
              <div className="relative rounded-2xl overflow-hidden mb-6 shadow-lg border border-border group/slider">
                <Swiper
                  modules={[Pagination, Autoplay, Navigation, EffectFade]}
                  effect={"fade"}
                  fadeEffect={{ crossFade: true }}
                  speed={1200}
                  spaceBetween={0}
                  slidesPerView={1}
                  pagination={{ clickable: true, dynamicBullets: true }}
                  navigation={true}
                  autoplay={{
                    delay: 4500 + index * 500,
                    disableOnInteraction: false,
                  }}
                  className="w-full aspect-[14/7] project-image-slider"
                >
                  {project.images?.map((img, imgIndex) => (
                    <SwiperSlide key={imgIndex} className="bg-muted">
                      <div className="relative w-full aspect-[14/7]  overflow-hidden">
                        <img
                          src={img}
                          alt={project.title}
                          className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover/slider:scale-105"
                        />
                      </div>
                    </SwiperSlide>
                  ))}
                </Swiper>
              </div>

              {/* PROJECT INFO */}
              <div className="flex flex-col flex-grow px-1">
                <div className="flex justify-between items-start mb-3">
                  <h3 className="text-xl font-bold text-foreground">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-3">
                    {project.github && (
                      <Link
                        to={project.github}
                        target="_blank"
                        className="text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Github size={18} />
                      </Link>
                    )}
                    <Link
                      to={project.url}
                      target="_blank"
                      className="text-muted-foreground hover:text-foreground transition-colors"
                    >
                      <ExternalLink size={18} />
                    </Link>
                  </div>
                </div>

                <p className="text-sm text-muted-foreground leading-relaxed mb-5 line-clamp-2">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider rounded-md bg-secondary/50 text-secondary-foreground border border-border/50"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* STYLES FOR ICON ARROWS */}
      <style>{`
        /* Remove default Swiper pseudo-element arrows */
        .project-image-slider .swiper-button-next::after,
        .project-image-slider .swiper-button-prev::after {
          display: none;
        }

        .project-image-slider .swiper-button-next,
        .project-image-slider .swiper-button-prev {
          background: rgba(255, 255, 255, 0.15);
          backdrop-filter: blur(12px);
          width: 42px;
          height: 42px;
          border-radius: 50%;
          color: white;
          opacity: 0;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          transform: scale(0.8);
          border: 1px solid rgba(255, 255, 255, 0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Hover card to show arrows */
        .group\/slider:hover .swiper-button-next,
        .group\/slider:hover .swiper-button-prev {
          opacity: 1;
          transform: scale(1);
        }

        /* Injecting custom icon content (Standard Swiper supports this via CSS) */
        .project-image-slider .swiper-button-prev {
          left: 15px;
        }
        .project-image-slider .swiper-button-next {
          right: 15px;
        }

        /* Adding the chevron icons using mask or simply font-icons if preferred, 
           but here we'll use a standard clean approach */
        .project-image-slider .swiper-button-prev::before {
          content: '←'; /* You can use a font icon or just a clean character */
          font-family: Arial, sans-serif;
          font-size: 18px;
        }
        .project-image-slider .swiper-button-next::before {
          content: '→';
          font-family: Arial, sans-serif;
          font-size: 18px;
        }

        /* Pagination dots */
        .project-image-slider .swiper-pagination-bullet {
          background: white;
          opacity: 0.5;
        }
        .project-image-slider .swiper-pagination-bullet-active {
          opacity: 1;
          background: white;
        }
      `}</style>
    </section>
  );
};

export default WorksSection;
