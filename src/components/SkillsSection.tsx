const skills = [
  { name: "HTML", details: "html5, jsx", level: 90, label: "Advanced" },
  {
    name: "CSS",
    details: "CSS3, SASS, Bootstrap, styled-components, Tailwind",
    level: 88,
    label: "Advanced",
  },
  { name: "Vanilla JavaScript", details: "", level: 65, label: "Intermediate" },
  { name: "TypeScript", details: "", level: 30, label: "Basic" },
  {
    name: "React.js",
    details: "Redux, Redux-toolkit",
    level: 70,
    label: "Intermediate",
  },
  { name: "Redux", details: "", level: 50, label: "Intermediate" },
  {
    name: "Next.js",
    details: "SSR, Redux-toolkit",
    level: 68,
    label: "Advanced",
  },
  {
    name: "WordPress",
    details: "Custom Theme Development | Elementor Widget Development",
    level: 80,
    label: "Advanced",
  },
  { name: "XD/Figma", details: "", level: 30, label: "Basic" },
  {
    name: "IDEs",
    details: "WebStorm, Visual Studio Code",
    level: 72,
    label: "Intermediate",
  },
  { name: "OS", details: "macOS, Windows", level: 70, label: "Intermediate" },
];

const learning = [
  { name: "Node JS", details: "", level: 25, label: "Basic" },

  { name: "PostgreSQL", details: "", level: 25, label: "Basic" },
];

const getLabelColor = (label: string) => {
  switch (label) {
    case "Advanced":
      return "bg-accent text-accent-foreground";
    case "Intermediate":
      return "bg-accent/80 text-accent-foreground";
    default:
      return "bg-accent/60 text-accent-foreground";
  }
};

const SkillBar = ({
  skill,
  index,
}: {
  skill: (typeof skills)[0];
  index: number;
}) => (
  <div
    className="animate-fade-up"
    style={{ animationDelay: `${(index + 1) * 80}ms` }}
  >
    <div className="mb-3">
      <span className="text-sm font-semibold text-foreground">
        {skill.name}
      </span>
      {skill.details && (
        <span className="text-xs text-muted-foreground ml-1.5">
          ({skill.details})
        </span>
      )}
    </div>
    <div className="relative h-[6px] w-full rounded-full bg-muted">
      {/* Filled bar */}
      <div
        className="absolute inset-y-0 left-0 rounded-full bg-foreground"
        style={{ width: `${skill.level}%` }}
      />
      {/* Label badge floating on bar */}
      <div className="absolute -top-[13px]" style={{ left: `${skill.level}%` }}>
        <span
          className={`relative -translate-x-1/2 inline-flex items-center px-4 py-1 text-[11px] font-bold tracking-wide uppercase rounded-full shadow-md whitespace-nowrap ${getLabelColor(skill.label)}`}
        >
          {skill.label}
        </span>
      </div>
    </div>
  </div>
);

const SkillsSection = () => {
  return (
    <section id="skills" className="py-16 md:py-24 bg-card/50">
      <div className="container mx-auto px-4 md:px-6 max-w-3xl">
        <h2 className="text-2xl md:text-3xl font-semibold text-foreground text-center mb-12 animate-fade-up">
          Skills
        </h2>

        <div className="space-y-8">
          {skills.map((skill, i) => (
            <SkillBar key={skill.name} skill={skill} index={i} />
          ))}
        </div>

        <h3 className="text-lg font-semibold text-foreground mt-16 mb-8 animate-fade-up">
          Learning
        </h3>

        <div className="space-y-8">
          {learning.map((skill, i) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              index={i + skills.length}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
