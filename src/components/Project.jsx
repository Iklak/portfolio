import ProjectCard from "./ProjectCard";

function Project() {
  const projects = [
    {
      title: "Restaurant Reservation System",
      tech: "React • Node.js • Express • MongoDB",
      description:
        "A complete restaurant reservation system with authentication and booking management.",
      image:
        "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1200",
      live: "https://restaurant-reservation-cofr.vercel.app/",
      github: "https://github.com/Iklak/restaurant-reservation",
    },
    {
      title: "Mini Amazon",
      tech: "React • Express • MongoDB",
      description:
        "An e-commerce application with authentication, cart, and product management.",
      image: "https://images.unsplash.com/photo-1556740749-887f6717d7e4?w=1200",
      live: "https://mini-amazon.vercel.app",
      github: "https://github.com/Iklak/mini-amazon",
    },
    {
      title: "Gym Management System",
      tech: "React • Node.js • Express • MongoDB",
      description:
        "A gym management platform for handling memberships, members, and billing.",
      image:
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=1200",
      live: "https://gym-management-web-app-two.vercel.app/",
      github: "https://github.com/Iklak/Gym-management-web-app",
    },
  ];

  return (
    <section className="bg-black text-white py-24">
      <div className="max-w-7xl mx-auto px-6">
        <h1 className="text-5xl font-bold text-center mb-4">
          Featured Projects
        </h1>

        <p className="text-center text-gray-400 mb-14">
          Some of the projects I've built using React, Node.js, Express,
          MongoDB, and Tailwind CSS.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project) => (
            <ProjectCard
              key={project.title}
              title={project.title}
              tech={project.tech}
              description={project.description}
              image={project.image}
              live={project.live}
              github={project.github}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
