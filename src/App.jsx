export default function Portfolio() {
  const projects = [
    {
      title: "Weather Forecast Web App",
      desc: "Built using Django and OpenWeatherMap API to display real-time weather updates for searched cities.",
      tech: ["Django", "Python", "HTML", "API"]
    },
    {
      title: "E-Commerce Website",
      desc: "Developed a complete e-commerce platform with authentication, cart system, product management, and order handling.",
      tech: ["Django", "SQLite3", "HTML", "CSS", "JavaScript"]
    },
    {
      title: "Blog Web Application",
      desc: "Created a blogging platform with CRUD operations, Django admin integration, and responsive templates.",
      tech: ["Django", "SQLite3", "HTML"]
    },
    {
      title: "Quiz & Events Platform",
      desc: "Designed a dynamic quiz system with score calculation, responsive UI, and backend logic using Django ORM.",
      tech: ["Django", "Tailwind CSS", "GitHub"]
    },
    {
      title: "Food Expense Tracker",
      desc: "Built a web application to manage and track food expenses with CRUD functionality and database integration.",
      tech: ["Django", "HTML", "SQLite3"]
    }
  ];

  const skills = [
    "Python",
    "Django",
    "HTML",
    "CSS",
    "Git",
    "GitHub",
    "VS Code"
  ];

  return (
    <div className="min-h-screen bg-black text-white px-6 py-10 font-sans">
      <div className="max-w-6xl mx-auto">
        {/* Hero Section */}
        <section className="grid md:grid-cols-2 gap-10 items-center mb-20">
          <div>
            <p className="text-green-400 text-lg mb-2">Hello, I'm</p>
            <h1 className="text-5xl md:text-6xl font-bold leading-tight">
              Aarthi K
            </h1>
            <h2 className="text-2xl text-gray-300 mt-4">
              Aspiring Python & Django Developer
            </h2>
            <p className="text-gray-400 mt-6 leading-relaxed text-lg">
              Enthusiastic and self-motivated developer passionate about building
              user-friendly web applications and solving real-world problems with code.
              Currently learning and growing through practical projects and continuous learning.
            </p>

            <div className="flex gap-4 mt-8 flex-wrap">
              <a
                href="https://github.com/Aarthi-creator"
                target="_blank"
                className="bg-green-500 hover:bg-green-600 transition px-6 py-3 rounded-2xl font-semibold"
              >
                GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/aarthi-k-5a609a385"
                target="_blank"
                className="border border-gray-600 hover:border-white transition px-6 py-3 rounded-2xl font-semibold"
              >
                LinkedIn
              </a>
            </div>
          </div>

          <div className="flex justify-center">
            <div className="w-72 h-72 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center text-7xl font-bold shadow-2xl">
              AK
            </div>
          </div>
        </section>

        {/* About */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-6">About Me</h2>
          <div className="bg-zinc-900 rounded-3xl p-8 shadow-lg">
            <p className="text-gray-300 text-lg leading-relaxed">
              I am a B.Com student transitioning into the IT field with strong interest in
              Python development and web technologies. I enjoy building projects,
              learning backend systems, and improving my problem-solving skills every day.
              My goal is to become a skilled full-stack developer and contribute to impactful tech projects.
            </p>
          </div>
        </section>

        {/* Skills */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-8">Skills</h2>

          <div className="flex flex-wrap gap-4">
            {skills.map((skill, index) => (
              <div
                key={index}
                className="bg-zinc-900 border border-zinc-700 px-5 py-3 rounded-2xl hover:border-green-400 transition"
              >
                {skill}
              </div>
            ))}
          </div>
        </section>

        {/* Projects */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-10">Projects</h2>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <div
                key={index}
                className="bg-zinc-900 p-7 rounded-3xl border border-zinc-800 hover:border-green-400 transition duration-300 hover:-translate-y-2"
              >
                <h3 className="text-2xl font-bold mb-4">{project.title}</h3>
                <p className="text-gray-400 leading-relaxed mb-5">
                  {project.desc}
                </p>

                <div className="flex flex-wrap gap-2">
                  {project.tech.map((tech, i) => (
                    <span
                      key={i}
                      className="bg-green-500/20 text-green-300 px-3 py-1 rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="mb-20">
          <h2 className="text-4xl font-bold mb-6">Education</h2>

          <div className="bg-zinc-900 rounded-3xl p-8 border border-zinc-800">
            <h3 className="text-2xl font-semibold">Bachelor of Commerce</h3>
            <p className="text-gray-400 mt-2">KBS Science and Commerce</p>
            <p className="text-gray-500">2020 - 2025</p>
          </div>
        </section>

        {/* Contact */}
        <section>
          <h2 className="text-4xl font-bold mb-8">Contact</h2>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
              <p className="text-gray-400">Email</p>
              <p className="text-xl mt-2">aarthiezhava@gmail.com</p>
            </div>

            <div className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
              <p className="text-gray-400">Location</p>
              <p className="text-xl mt-2">Gujarat, India</p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center text-gray-500 mt-20 pb-8">
          Built with React + Tailwind CSS
        </footer>
      </div>
    </div>
  );
}
