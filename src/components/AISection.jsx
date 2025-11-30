const aiWorks = [
  {
    title: "AI Summarizer API",
    status: "Building",
    notes: "Custom LLM summarizer",
  },
  {
    title: "Prompt Engine",
    status: "Prototype",
    notes: "Prompt → image generator logic",
  },
];

export default function AISection() {
  return (
    <section id="ai" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2">AI Work</h2>
      <p className="text-gray-400 mb-8">
        Current AI projects I'm experimenting with.
      </p>

      <div className="space-y-4">
        {aiWorks.map((a) => (
          <div
            key={a.title}
            className="bg-white/5 border border-white/10 p-5 rounded-2xl backdrop-blur-xl flex justify-between"
          >
            <div>
              <h3 className="font-semibold">{a.title}</h3>
              <p className="text-gray-300 text-sm">{a.notes}</p>
            </div>

            <div className="px-4 py-1 rounded-full text-sm bg-white/10 border border-white/20">
              {a.status}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
