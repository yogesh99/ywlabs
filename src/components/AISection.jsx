const aiWorks = [
  {
    title: "Real-Time Speech-to-Speech Translator",
    status: "In Progress",
    notes:
      "AI pipeline that listens to a speaker’s audio, transcribes it, translates it, and speaks back in the listener’s native language. ",
    tech: "Tech/Libraries/Packages: Whisper, SpeechRecognition, transformers, fairseq, gTTS/pyttsx3",
  },
  {
    title: "Long-Form Text Summarisation Engine",
    status: "In Progress",
    notes:
      "AI model that converts long chapters into short, accurate, and easy-to-read summaries.",
    tech: "Tech/Libraries/Packages: transformers (T5/BART/LLM APIs), spaCy, FastAPI",
  },
  {
    title: "AI Resume Analyzer",
    status: "In Progress",
    notes:
      "System that evaluates resumes, scores them, and identifies missing skills based on domain and experience.",
    tech: "Tech/Libraries/Packages: spaCy, Sentence-BERT, transformers, OpenAI API, PyPDF2/pdfminer.six",
  },
];

export default function AISection() {
  return (
    <section id="ai" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2">
        On going AI Research & Development
      </h2>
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
              <h3 className="font-bold text-2xl">{a.title}</h3>
              <p className="text-gray-200 text-sm">{a.notes}</p>
              <p className="text-gray-400 text-sm">{a.tech}</p>
            </div>

            <div className="px-2 py-7 rounded-sm  text-sm bg-white/10 border border-white/20 align-middle">
              {a.status}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
