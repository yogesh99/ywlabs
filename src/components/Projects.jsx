const projects = [
  {
    title: "Video to MP3",
    desc: "Extract audio from the uploaded video and download the MP3. These projects are created only for demonstration.",
    tech: "Python, Flask, Python Libraries - ",
    demo: "https://video2audio.onrender.com/",
  },
  {
    title: "Youtube URL to MP3",
    desc: "Processing the Youtube URL and extracting only the MP3. These projects are created only for demonstration. ",
    tech: "Python, Flask, Python Libraries -  ",
    demo: "https://youtube2mp3web.onrender.com/",
  },
  {
    title: "Simple UI for 12 Houses Description in Astrology",
    desc: "Description of the Houses on Toggle click. ",
    tech: "ReactJS, Modern CSS  ",
    demo: "https://yogesh99.github.io/astroysw-houses/",
  },
  {
    title: "Demo NGO Website Template",
    desc: "Showcasing the use of Modern CSS and ReactJS and created a template for the same.",
    tech: "ReactJS, Progressive Web App (PWA), Modern CSS  ",
    demo: "https://yogesh99.github.io/ngo-website/",
  },

  {
    title: "Favicon Generator",
    desc: "Converts a single PNG or JPEG image into multiple favicon sizes (16×16, 32×32, 64×64, 128×128, 256×256) and download the zip file.",
    tech: "Pillow (PIL), FastAPI/Flask, python-multipart",
    demo: "https://favicon-generator-wz3y.onrender.com/",
  },

  {
    title: "PDF → DOCX Converter App",
    desc: "Upload a PDF → Convert to DOCX → Download editable file.",
    tech: "pdf2docx OR pypandoc, PyMuPDF (fitz) OR pdfminer.six, FastAPI / Flask, Render (Web Service)",
    demo: "https://favicon-generator-wz3y.onrender.com/",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="max-w-6xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2">Projects</h2>
      <p className="text-gray-400 mb-8">Recent work and experiments.</p>

      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((p) => (
          <div
            key={p.title}
            className="bg-white/5 border border-white/10 p-6 rounded-2xl backdrop-blur-xl transition hover:bg-white/10"
          >
            <h3 className="text-xl font-semibold">{p.title}</h3>
            <p className="text-gray-300 mt-2">{p.desc}</p>
            <p className="text-gray-400 mt-4">
              <b>Tech Stack</b> : {p.tech}
            </p>
            <div className="mt-4 flex gap-3">
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  className="px-4 py-1 rounded-lg bg-white/10 border border-white/20 cursor-pointer"
                >
                  Demo
                </a>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
