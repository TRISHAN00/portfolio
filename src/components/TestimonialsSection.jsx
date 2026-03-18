import { Quote } from 'lucide-react';
import 'swiper/css';
import 'swiper/css/effect-fade';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import { Autoplay, EffectFade, Navigation, Pagination } from 'swiper/modules';
import { Swiper, SwiperSlide } from 'swiper/react';

const testimonials = [
  {
    name: 'Sarah Chen',
    role: 'CEO, TechVista',
    text: 'Trishan delivered an outstanding e-commerce platform that exceeded our expectations. His attention to detail and clean code made the project a huge success.',
    avatar: 'SC',
  },
  {
    name: 'James Miller',
    role: 'Founder, StartupHub',
    text: 'Working with Trishan was a fantastic experience. He transformed our vision into a pixel-perfect, high-performance web application in record time.',
    avatar: 'JM',
  },
  {
    name: 'Ayesha Rahman',
    role: 'Marketing Director, BrandCo',
    text: 'Exceptional developer! Trishan built our landing pages with stunning animations and perfect responsiveness. Our conversion rate increased by 40%.',
    avatar: 'AR',
  },
  {
    name: 'David Park',
    role: 'CTO, CloudSync',
    text: 'Trishan\'s expertise in React and Next.js is top-notch. He delivered a complex dashboard application with real-time features flawlessly.',
    avatar: 'DP',
  },
];

const TestimonialsSection = () => {
  return (
    <section id="testimonials" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground text-center mb-12 animate-fade-up">
          Testimonials
        </h2>

        <Swiper
          modules={[Autoplay, Pagination, Navigation, EffectFade]}
          effect="fade"
          fadeEffect={{ crossFade: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          pagination={{ clickable: true }}
          navigation
          loop
          speed={800}
          className="testimonials-swiper"
        >
          {testimonials.map((t, i) => (
            <SwiperSlide key={i}>
              <div className="relative p-8 md:p-10 rounded-xl bg-card border border-border text-center">
                <Quote className="mx-auto w-10 h-10 text-accent/30 mb-6" />
                <p className="text-base md:text-lg text-muted-foreground leading-relaxed mb-6">
                  "{t.text}"
                </p>
                <div className="flex items-center justify-center gap-3">
                  <div className="w-11 h-11 rounded-full bg-accent text-accent-foreground flex items-center justify-center text-sm font-bold shrink-0">
                    {t.avatar}
                  </div>
                  <div className="text-left">
                    <p className="text-sm font-semibold text-foreground">{t.name}</p>
                    <p className="text-xs text-muted-foreground">{t.role}</p>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <style>{`
        .testimonials-swiper {
          padding-bottom: 2.5rem;
        }
        .testimonials-swiper .swiper-pagination-bullet {
          background: hsl(var(--muted-foreground) / 0.3);
          opacity: 1;
          width: 8px;
          height: 8px;
          transition: all 0.3s;
        }
        .testimonials-swiper .swiper-pagination-bullet-active {
          background: hsl(var(--accent));
          width: 24px;
          border-radius: 4px;
        }
        .testimonials-swiper .swiper-button-prev,
        .testimonials-swiper .swiper-button-next {
          width: 40px;
          height: 40px;
          border-radius: 50%;
          padding: 8px;
          background: #2a2a2a;
          color: #fff;
          border: 1px solid hsl(var(--border));
          transition: color 0.2s;
        }
        .testimonials-swiper .swiper-button-prev:hover,
        .testimonials-swiper .swiper-button-next:hover {
          color: #fff;
        }
        .testimonials-swiper .swiper-button-prev::after,
        .testimonials-swiper .swiper-button-next::after {
          font-size: 12px;
          font-weight: bold;
        }
      `}</style>
    </section>
  );
};

export default TestimonialsSection;
