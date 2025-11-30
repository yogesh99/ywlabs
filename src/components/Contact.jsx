export default function Contact() {
  return (
    <section id="contact" className="max-w-4xl mx-auto px-6 py-20">
      <h2 className="text-3xl font-semibold mb-2 fade-up">Contact</h2>
      <p className="text-gray-400 mb-8 fade-up">
        Feel free to reach out anytime for collaborations, projects, or AI work.
      </p>

      <div className="glass border rounded-3xl p-8 backdrop-blur-xl fade-up-delay-1">
        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-1">Email</h3>
          <a
            href="mailto:yogesh.waradkar9@example.com"
            className="text-[--accent-2] hover:text-white transition"
          >
            yogesh.waradkar9@example.com
          </a>
        </div>

        <div className="mb-6">
          <h3 className="text-lg font-semibold mb-1">Phone</h3>
          <a
            href="tel:+919930106939"
            className="text-[--accent-1] hover:text-white transition"
          >
            +91 9930106939
          </a>
        </div>

        {/* Socials - optional */}
        <div className="mt-8">
          <h3 className="text-lg font-semibold mb-3">Social Profiles</h3>
          <div className="flex gap-6 text-gray-300 text-lg">
            <a
              href="https://github.com/yogesh99"
              target="_blank"
              className="hover:text-white"
            >
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/yogesh-w-68a9161a"
              target="_blank"
              className="hover:text-white"
            >
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
