import { Monitor, Building2, Layout, Layers } from 'lucide-react';

const services = [
  {
    icon: Monitor,
    title: 'Full pages Website design',
    description: 'Crafting immersive and engaging full-page website designs that captivate audiences and deliver a seamless user experience.',
  },
  {
    icon: Building2,
    title: 'Company website design',
    description: 'Transform your online presence with our sleek and modern company website design.',
  },
  {
    icon: Layout,
    title: 'Landing page design',
    description: 'Crafting compelling first impressions with our innovative landing page designs. Elevate your online presence effortlessly.',
  },
  {
    icon: Layers,
    title: 'Framer development',
    description: 'Transforming design into captivating digital realities with precision and innovation using design tools called Framer.',
  },
];

const ServicesSection = () => {
  return (
    <section id="services" className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        <div className="max-w-xl mx-auto lg:mx-0">
          <h2 className="text-sm font-medium text-muted-foreground mb-6 animate-fade-up">
            What i do
          </h2>
          <div className="space-y-4">
            {services.map((service, index) => (
              <div
                key={index}
                className={`p-5 bg-card rounded-xl border border-border hover-lift cursor-pointer group animate-fade-up animation-delay-${(index + 1) * 100}`}
              >
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-secondary flex items-center justify-center group-hover:bg-foreground transition-colors duration-300">
                    <service.icon className="w-5 h-5 text-foreground group-hover:text-background transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-foreground mb-1">
                      {service.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {service.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
