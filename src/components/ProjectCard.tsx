import React from "react";

interface ProjectCardProps {
  title: string;
  description: React.ReactNode;
  imageUrl: string;
  githubUrl: string;
  siteUrl?: string;
  technologies?: string[];
}

const techColors: { [key: string]: string } = {
  React: "bg-blue-500",
  CSS: "bg-blue-700",
  Javascript: "bg-yellow-400",
  Java: "bg-red-500",
  HTML: "bg-orange-500",
  Typescript: "bg-blue-600",
  Springboot: "bg-green-500",
  Vite: "bg-pink-500",
  Tailwind: "bg-cyan-500",
  Maven: "bg-blue-700",
  JUnit: "bg-red-500",
  MDX_Markdown: "bg-blue-500",
  Astro: "bg-purple-700",
};

const ProjectCard: React.FC<ProjectCardProps> = ({
  title,
  description,
  imageUrl,
  githubUrl,
  siteUrl,
  technologies = [],
}) => {
  return (
    <div className="bg-gray-800 text-white rounded-xl p-6 flex flex-col md:flex-row gap-4 shadow-lg">
      <div className="flex-1 flex flex-col justify-between">
        {/* top part */}
        <div>
          <h2 className="text-xl font-semibold flex items-center gap-2">
            {title}
          </h2>
          <p className="mt-2 mb-2 text-gray-300">{description}</p>

          {technologies.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-4">
              {technologies.map((tech, index) => (
                <span
                  key={index}
                  className={`${techColors[tech] || "bg-gray-500"} text-xs text-white px-2 py-1 rounded`}
                >
                  {tech}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* bottom part */}
        <div className="mt-auto">
          <div className="flex-shrink-0">
            <img
              src={imageUrl}
              alt={title}
              className="rounded-xl object-cover w-full md:w-72"
            />
          </div>

          <div className="mt-4 flex gap-2">
            <a
              href={githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
            >
              view GitHub
            </a>
            {siteUrl && (
              <a
                href={siteUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gray-700 hover:bg-gray-600 px-4 py-2 rounded"
              >
                visit site
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
