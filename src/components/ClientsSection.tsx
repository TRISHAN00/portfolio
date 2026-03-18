import "swiper/css";
import { Autoplay } from "swiper/modules";
import { Swiper, SwiperSlide } from "swiper/react";

import gmq from "@/assets/clients/gmq-au-logo.webp";
import omeraGasOne from "@/assets/clients/omera-gasone-logo.svg";
import runRise from "@/assets/clients/runrise-nation.png";
import theMuslin from "@/assets/clients/themuslin-logo.svg";
import tripleApp from "@/assets/clients/triple-appar-logo.svg";
import tropicalHome from "@/assets/clients/tropical-homes-logo.svg";
import vapeDream from "@/assets/clients/vapedreamhub.png";

export const CLIENT_PROJECTS = [
  {
    name: "RunRise Nation",
    logo: runRise,
    contribution: "Full-stack e-commerce & Admin Dashboard (MERN Stack)",
    isBgWhite: false,
  },
  {
    name: "Omera Gas One",
    logo: omeraGasOne,
    contribution: "React Frontend & Yii2 CMS API Integration",
    isBgWhite: false,
  },
  {
    name: "Tropical Homes",
    logo: tropicalHome,
    contribution: "Next.js Development (Collaborative Project)",
    isBgWhite: false,
  },
  {
    name: "The Muslin BD",
    logo: theMuslin,
    contribution: "UI Development: Bootstrap HTML Template Design",
    isBgWhite: true,
  },
  {
    name: "Triple Apparels",
    logo: tripleApp,
    contribution: "React Frontend & Yii2 CMS  Integration",
    isBgWhite: false,
  },
  {
    name: "Vape Dream Hub",
    logo: vapeDream,
    contribution: "Full Custom WooCommerce & WordPress Development",
    isBgWhite: true,
  },
  {
    name: "GMQ Global Australia",
    logo: gmq,
    contribution: "Next.js Development & AWS Deployment",
    isBgWhite: true,
  },
];

const ClientsSection = () => {
  return (
    <section
      id="clients"
      className="py-20 bg-card/30 border-y border-border/50 overflow-hidden"
    >
      <div className="container mx-auto px-4 md:px-6">
        {/* Header Section */}
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-4 animate-fade-up">
            Brands I’ve Empowered
          </h2>
          <p className="text-muted-foreground text-sm md:text-base max-w-2xl mx-auto leading-relaxed animate-fade-up animation-delay-100">
            Whether as part of a high-performing agency team, a part-time
            collaborator, or an independent freelancer, I’ve played a key role
            in building digital experiences for these innovative companies.
          </p>
        </div>

        {/* Infinite Logo Slider */}
        <Swiper
          modules={[Autoplay]}
          slidesPerView={2}
          spaceBetween={30}
          loop={true}
          speed={5000}
          autoplay={{
            delay: 0,
            disableOnInteraction: false,
          }}
          breakpoints={{
            640: { slidesPerView: 3, spaceBetween: 40 },
            1024: { slidesPerView: 5, spaceBetween: 60 },
          }}
          className="clients-swiper"
        >
          {CLIENT_PROJECTS.map((client, index) => (
            <SwiperSlide key={index}>
              <div className="group relative flex items-center justify-center h-32 w-full px-2 transition-all duration-500">
                {/* Logo Container with Conditional Background */}
                <div
                  className={`relative z-10 flex items-center justify-center transition-all duration-500 group-hover:scale-110 
                  ${
                    client.isBgWhite
                      ? "h-16 w-full max-w-[160px] bg-white rounded-xl p-3 shadow-sm border border-white/10"
                      : "h-20 w-full"
                  }`}
                >
                  {client.logo.includes("/") ? (
                    <img
                      src={client.logo}
                      alt={client.name}
                      className="max-h-full max-w-full w-auto object-contain transition-transform"
                    />
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="w-8 h-8 rounded bg-accent/20 flex items-center justify-center text-[10px] font-bold text-accent">
                        {client.logo}
                      </span>
                      <span className="text-sm font-bold text-foreground">
                        {client.name}
                      </span>
                    </div>
                  )}
                </div>

                {/* Interactive Tooltip Card */}
                <div className="absolute -top-12 left-1/2 -translate-x-1/2 w-48 p-3 rounded-xl bg-popover border border-border shadow-2xl opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 pointer-events-none z-50 text-center">
                  <p className="text-[10px] font-bold text-accent uppercase mb-1">
                    {client.name}
                  </p>
                  <p className="text-[11px] text-foreground leading-tight">
                    {client.contribution}
                  </p>
                  {/* Tooltip Arrow */}
                  <div className="absolute bottom-[-5px] left-1/2 -translate-x-1/2 w-2.5 h-2.5 bg-popover border-r border-b border-border rotate-45" />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .clients-swiper .swiper-wrapper {
          transition-timing-function: linear !important;
        }
        /* Essential to prevent tooltips from getting cut off */
        .clients-swiper {
          overflow: visible !important;
          padding-top: 40px; 
        }
      `}</style>
    </section>
  );
};

export default ClientsSection;
