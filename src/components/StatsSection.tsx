import { Briefcase, Users, CalendarDays, Award } from 'lucide-react';

const stats = [
  { icon: Briefcase, value: '50+', label: 'Projects Delivered' },
  { icon: Users, value: '98%', label: 'Client Satisfaction' },
  { icon: CalendarDays, value: '2+', label: 'Years Experience' },
  { icon: Award, value: '30+', label: 'Happy Clients' },
];

const StatsSection = () => {
  return (
    <section className="py-14 md:py-20 bg-card/50">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className="flex flex-col items-center text-center animate-fade-up"
              style={{ animationDelay: `${(i + 1) * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-xl bg-accent/15 flex items-center justify-center mb-3">
                <stat.icon className="w-6 h-6 text-accent" />
              </div>
              <span className="text-2xl md:text-3xl font-bold text-foreground mb-1">
                {stat.value}
              </span>
              <span className="text-xs text-muted-foreground font-medium">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default StatsSection;
