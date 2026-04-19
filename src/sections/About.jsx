import { Code2, Lightbulb, Rocket, BookOpen } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Fullstack",
    description:
      "From Spring Boot APIs to React.js interfaces, I cover the full application stack end-to-end.",
  },
  {
    icon: Rocket,
    title: "Performance",
    description:
      "I optimize at every layer — efficient REST APIs, reactive UIs, and cloud deployments.",
  },
  {
    icon: BookOpen,
    title: "Always Learning",
    description: "CS student combining academic rigor with hands-on personal projects.",
  },
  {
    icon: Lightbulb,
    title: "Curiosity",
    description:
      "Constantly exploring new tech: Airflow, Docker, AWS and beyond.",
  },
];

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Learn, build,
              <span className="font-serif italic font-normal text-white">
                {" "}
                iterate.
              </span>
            </h2>

            <div className="space-y-4 text-muted-foreground animate-fade-in animation-delay-200">
              <p>
                I am a junior full-stack developer and I am currently in my third year of a Bachelor's degree in Computer Science at HEI Madagascar. 
                My passion for development stems from a deep curiosity about how web and mobile applications work.
              </p>
              <p>
                I specialize in <span className="text-primary font-medium">Java Spring Boot</span> on
                the backend and <span className="text-primary font-medium">React.js</span> on
                the frontend. I work with PostgreSQL and MySQL for data management, and explore
                tools like Docker, AWS, and Apache Airflow for deployments and data pipelines.
              </p>
              <p>
                Every personal project is an opportunity to learn something new and grow closer
                to the developer I aim to become.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-delay-300">
              <p className="text-lg font-medium italic text-foreground">
                "My goal is to join a team where I can contribute meaningfully
                while continuing to grow — technically and as a person."
              </p>
            </div>
          </div>

          {/* Right Column - Highlights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <div
                key={idx}
                className="glass p-6 rounded-2xl animate-fade-in"
                style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              >
                <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                  <item.icon className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
