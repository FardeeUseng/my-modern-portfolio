import { Award, Trophy, Shield } from "lucide-react";

export default function Certifications() {
  const certifications = [
    {
      icon: Award,
      title: "Certified UX Designer",
      org: "Awarded by Design Institute of America",
    },
    {
      icon: Trophy,
      title: "Web Innovator Award 2023",
      org: "Presented by TechCon",
    },
    {
      icon: Shield,
      title: "Advanced React Developer",
      org: "Certified by The React Foundation",
    },
  ];

  return (
    <section id="certifications" className="col-span-12 lg:col-span-8">
      <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 h-full">
        <p className="font-mono text-sm uppercase tracking-[0.2em] text-zinc-400">
          // CERTIFICATIONS
        </p>
        <h2 className="mt-4 text-3xl font-bold text-white">
          Industry Recognitions
        </h2>
        <div className="mt-8 space-y-6">
          {certifications.map((cert, index) => {
            const Icon = cert.icon;
            return (
              <div key={index} className="flex items-start gap-4">
                <Icon className="text-white mt-1" size={24} />
                <div>
                  <h3 className="font-semibold text-white">{cert.title}</h3>
                  <p className="text-sm text-zinc-400">{cert.org}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
