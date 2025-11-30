import { FiDownload } from "react-icons/fi";
import ParticleCanvas from "./ParticleCanvas";
export default function Hero() {
  return (
    <section
      id="hero"
      className="min-h-screen flex items-center justify-center px-6 relative overflow-hidden"
    >
      <ParticleCanvas count={80} maxSpeed={0.5} size={2} />
      {/* Background glow blobs */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute w-[600px] h-[600px] rounded-full blur-[130px] opacity-25 bg-[radial-gradient(circle,var(--accent-1),transparent)] -top-40 -left-40"></div>
        <div className="absolute w-[500px] h-[500px] rounded-full blur-[130px] opacity-20 bg-[radial-gradient(circle,var(--accent-2),transparent)] top-20 right-0"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* LEFT: Text Section */}
        <div className="fade-up">
          <h1 className="text-6xl md:text-7xl font-extrabold leading-tight">
            Hi, I'm <br />
            <span
              style={{
                background:
                  "linear-gradient(90deg,var(--accent-1),var(--accent-2))",
                WebkitBackgroundClip: "text",
                color: "transparent",
              }}
            >
              Yogesh
            </span>
          </h1>

          <p className="mt-5 text-lg text-gray-300 max-w-xl leading-relaxed">
            AI Engineer & Full-Stack Developer focused on building powerful AI
            tools, modern UI, and high-performance applications.
          </p>

          <div className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="px-6 py-3 rounded-xl glass border hover:bg-white/10 transition"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded-xl border border-white/20 hover:bg-white/10 transition"
            >
              Contact Me
            </a>
          </div>
        </div>

        {/* RIGHT: Glass Card Glow */}
        <div className="fade-up-delay-1 flex justify-center">
          <div className="relative w-[320px] h-[420px] rounded-3xl glass border flex flex-col items-center justify-center p-8">
            {/* Inner Glow */}
            <div
              className="absolute inset-0 rounded-3xl blur-[80px]"
              style={{
                background:
                  "radial-gradient(600px at 40% 20%, rgba(139,92,246,0.25), transparent), radial-gradient(500px at 60% 80%, rgba(6,182,212,0.20), transparent)",
              }}
            ></div>

            <div className="relative z-10 flex flex-col items-center">
              <div
                className="w-40 h-40 rounded-full flex items-center justify-center text-4xl font-bold shadow-xl"
                style={{
                  background:
                    "linear-gradient(135deg,var(--accent-1),var(--accent-2))",
                  color: "#fff",
                }}
              >
                YW
              </div>

              <h3 className="mt-6 text-xl font-semibold">Yogesh Waradkar</h3>
              <p className="text-gray-300 text-sm">
                AI · Automation · Full-Stack
              </p>

              <a
                href="/Resume_YogeshWaradkar.pdf"
                download="Resume_YogeshWaradkar.pdf"
                Download
                className="mt-6 px-6 py-2 rounded-xl border border-white/20 hover:bg-white/10 transition"
              >
                Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
