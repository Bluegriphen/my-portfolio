import assets from "../assets/assets.js";

const projects = [
  {
    title: "VSITR Paper Portal",
    desc: "React-based platform for students to download academic papers with Firebase integration and admin panel.",
    tech: ["React", "Firebase"],
    live: "https://vsitr-paper.web.app/",
    github: "https://github.com/Bluegriphen/vsitr-paper",
    image: assets.vsitrPaper1,
  },
  {
    title: "Food Delivery App",
    desc: "Full-stack MERN application with authentication, admin panel, and user interface.",
    tech: ["MongoDB", "Express", "React", "Node"],
    live: "#",
    github: "https://github.com/Bluegriphen/food-mart",
    image: assets.foodMart,
  },
  {
  id: "news-app",
  title: "News Paper App",
  desc: "React-based news application fetching real-time articles using News API with category filters.",
  tech: ["React", "Bootstrap", "Fetch API"],
  live: "#",
  github: "https://github.com/Bluegriphen/news-website", 
  image: assets.newsApp, 
  features: [
    "Real-time News Fetching",
    "Category wise Filter",
    "Responsive Design with Bootstrap",
    "News API Integration",
  ],
  
},
{
  id: "portfolio",
  title: "Personal Portfolio",
  desc: "Modern developer portfolio built with React and Tailwind CSS showcasing projects and skills.",
  tech: ["React", "Tailwind CSS"],
  live: "https://priyanka-portfolio-azure.vercel.app/", 
  github: "https://github.com/Bluegriphen/my-portfolio", // sahi link daal dena
  image: assets.portfolio, 
  features: [
    "Responsive Design",
    "Project Detail Pages",
    "Smooth Animations",
    "React Router Navigation",
  ],
},
{
  id: "eye-hospital",
  title: "Naman Hospital Website",
  desc: "Full-stack hospital website with appointment booking, patient management using React, Node, Express and PostgreSQL.",
  tech: ["React", "Tailwind CSS", "Node", "Express", "PostgreSQL"],
  live: "#",
  github: "https://github.com/Bluegriphen/Naman_Hospital", // sahi link daal dena
  image: assets.eyeHospital, // baad mein add karna
  features: [
    "Online Appointment Booking",
    "Patient Management",
    "Responsive Design",
    "REST API Integration",
    "PostgreSQL Database",
  ],
},
{
  id: "aarav-pos",
  title: "AaravPOS - Salon Management System",
  desc: "Beauty parlour and salon management system built during internship with React, Redux and Reactstrap.",
  tech: ["React", "Redux", "Reactstrap"],
  live: "https://aaravpos.com/",
  github: "#", 
  image: assets.pos, 
  features: [
    "Salon & Parlour Management",
    "State Management with Redux",
    "Responsive UI with Reactstrap",
    "Booking & Appointment System",
  ],
},

{
  id: "the-pharmacist",
  title: "The Pharmacist - Healthcare and Pharmacy Website",
  desc: "The Pharmacist is a modern healthcare and online pharmacy platform built with Next.js 16, React 19, TypeScript, and Sanity CMS. It provides product browsing, health condition and treatment information, patient reviews, contact form functionality, and a dedicated Sanity Studio for content management. The platform also includes SEO optimization, dynamic metadata, sitemap generation, robots.txt, and responsive UI.",
  tech: ["Next.js 16", "React 19", "TypeScript", "Sanity CMS", "CSS Modules", "SEO"],
  live: "https://the-pharmacist.vercel.app/",
  github: "https://github.com/Priyankasapp/the-pharmacist",
  image: assets.pharmalist,
  features: [
    "Online Pharmacy & Product Browsing",
    "Dynamic Product and Category Management",
    "Health Conditions & Treatment Pages",
    "Sanity CMS Integration",
    "Patient Reviews & Contact Form",
    "SEO Optimization & Dynamic Metadata",
    "Sitemap, Robots.txt & LLMs.txt",
    "Responsive UI Design",
  ],
},

{
  id: "maison-lior",
  title: "Maison Lior - Luxury Wedding Planner Website",
  desc: "Maison Lior is a luxury wedding planning and design website built with React, TypeScript, and Vite. It showcases wedding planning services, packages, past weddings, and an editorial journal while providing an enquiry form for prospective clients. The website features elegant typography, warm neutral colours, responsive layouts, and subtle animations.",
  tech: ["React", "TypeScript", "Vite", "React Router", "Tailwind CSS", "Framer Motion"],
  live: "https://wedding-planner-web-app-virid.vercel.app/",
  github: "https://github.com/Priyankasapp/wedding-planner-webApp",
  image: assets.misionLior,
  features: [
    "Home, About, Services, Portfolio & Journal Pages",
    "Responsive Navigation & Mobile Menu",
    "Wedding Services & Package Showcase",
    "Filterable Wedding Portfolio",
    "Project & Journal Detail Pages",
    "Enquiry Form with Field Validation",
    "Expandable FAQs & Location Map",
    "Framer Motion Animations & Image Transitions",
    "SEO Optimization, Sitemap & Robots.txt",
  ],
},

{
  id: "mini-craft",
  title: "Mini Craft - Interactive 3D Web Application",
  desc: "Mini Craft is an interactive web application built with React 19, Vite, and Three.js. It uses React Three Fiber and related 3D libraries to create immersive 3D experiences, with Zustand for state management and React Router for navigation.",
  tech: [
    "React 19",
    "JavaScript",
    "Vite",
    "React Router",
    "Three.js",
    "React Three Fiber",
    "React Three Drei",
    "React Three Cannon",
    "Zustand"
  ],
  live: "https://mini-craft-phi.vercel.app/",
  github: "https://github.com/Priyankasapp/mini-craft",
  image: assets.miniCraft,
  features: [
    "Interactive 3D Experiences",
    "3D Rendering with Three.js",
    "Physics-Based Interactions",
    "React Three Fiber Integration",
    "State Management with Zustand",
    "Client-Side Routing",
    "Responsive User Interface"
  ],
},


];

const Projects = () => {
  return (
    <section id="projects" className="max-w-7xl mx-auto px-6 py-24">

      {/* TITLE */}
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-4xl font-bold">
          My <span className="text-cyan-400">Projects</span>
        </h2>
        <p className="text-gray-400 mt-2 text-sm">
          Some of my recent work
        </p>
      </div>

      {/* GRID */}
      <div className="grid md:grid-cols-2 gap-8">

        {projects.map((project, index) => (
          <div
            key={index}
            className="relative bg-[#0f172a] rounded-2xl overflow-hidden border border-gray-800 
                       transition duration-300 hover:-translate-y-2 
                       hover:shadow-lg hover:shadow-cyan-400/10"
          >

            {/* TOP RIGHT GLOW */}
            <div className="absolute -top-16 -right-16 w-40 h-40 bg-cyan-400/10 rounded-full"></div>

            {/* IMAGE */}
            <div className="overflow-hidden">
              <img
                src={project.image}
                alt={project.title}
                className="w-full h-52 object-cover transition duration-500 hover:scale-105"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6 relative z-10">

              {/* TITLE */}
              <h3 className="text-xl font-semibold mb-2">
                {project.title}
              </h3>

              {/* DESC */}
              <p className="text-gray-400 text-sm mb-4">
                {project.desc}
              </p>

              {/* TECH */}
              <div className="flex flex-wrap gap-2 mb-6">
                {project.tech.map((t, i) => (
                  <span
                    key={i}
                    className="bg-cyan-400/10 text-cyan-400 px-2 py-1 text-xs rounded"
                  >
                    {t}
                  </span>
                ))}
              </div>

              {/* BUTTONS */}
              <div className="flex gap-4">
                {project.live !== "#"?  <a
                  href={project.live}
                  target="_blank"
                  className="bg-cyan-400 text-black px-4 py-2 rounded-lg text-sm 
                             hover:bg-cyan-300 transition"
                >
                  Live Demo
                </a>:<span className="bg-gray-700 text-gray-500 px-4 py-2 rounded-lg text-sm cursor-not-allowed">
    Coming Soon
  </span>}
               {project.github !== "#"? <a
                  href={project.github}
                  target="_blank"
                  className="border border-cyan-400 px-4 py-2 rounded-lg text-sm 
                             hover:bg-cyan-400 hover:text-black transition"
                >
                  GitHub
                </a>:<span className="bg-gray-700 text-gray-500 px-4 py-2 rounded-lg text-sm cursor-not-allowed">
    Disabled
  </span>}

               
              </div>

            </div>
          </div>
        ))}

      </div>
    </section>
  );
};

export default Projects;