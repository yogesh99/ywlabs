const skills = [
  { name: "ReactJS", level: 90 },
  { name: "JavaScript", level: 85 },
  { name: "Python", level: 85 },
  { name: "AI / ML", level: 75 },
  { name: "NodeJS", level: 80 },
  { name: "Tailwind CSS", level: 85 },
];

export default function Skills() {
  return (
    <section id="skills" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2">Skills</h2>
      <p className="text-gray-400 mb-8">Core technologies I use every day.</p>

      <div className="space-y-6">
        {skills.map((s) => (
          <div
            key={s.name}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl"
          >
            <div className="flex justify-between text-sm mb-3">
              <span>{s.name}</span>
              <span className="text-gray-400">{s.level}%</span>
            </div>

            <div className="h-2 bg-gray-700/40 rounded-full overflow-hidden">
              <div
                className="h-full rounded-full bg-linear-to-r from-[#8b5cf6] to-[#06b6d4]"
                style={{ width: `${s.level}%` }}
              ></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
