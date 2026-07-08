import Button from "./Button";

function ProjectCard({ title, tech, description, image, live, github }) {
  return (
    <div className="bg-gray-900 rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300">
      <img src={image} alt={title} className="w-full h-56 object-cover" />

      <div className="p-6">
        <h2 className="text-2xl font-bold mb-2">{title}</h2>

        <p className="text-blue-400 mb-3">{tech}</p>

        <p className="text-gray-400 mb-6">{description}</p>

        <div className="flex gap-3">
          <Button
            text="Live Demo"
            color="bg-blue-600"
            onClick={() => window.open(live, "_blank")}
          />

          <Button
            text="GitHub"
            color="bg-gray-700"
            onClick={() => window.open(github, "_blank")}
          />
        </div>
      </div>
    </div>
  );
}

export default ProjectCard;
