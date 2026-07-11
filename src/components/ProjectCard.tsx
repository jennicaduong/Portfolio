import React from "react";

interface ProjectCardProps {
  title: string;
  description: React.ReactNode;
  imageUrl: string;
  technologies?: string[];
  className?: string;
  isDragging?: boolean;
  noteClassName?: string;
  pinClassName?: string;
  onPointerDown?: (event: React.PointerEvent<HTMLDivElement>) => void;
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
  technologies = [],
  className = "",
  isDragging = false,
  noteClassName = "",
  pinClassName = "",
  onPointerDown,
}) => {
  return (
    <div
      data-project-card="true"
      data-dragging={isDragging ? "true" : "false"}
      className={`project-card-inner post-it-note relative cursor-pointer p-6 pt-10 text-[#3f3a2f] flex flex-col md:flex-row gap-4 border border-[#00000014] ${noteClassName} ${className}`}
      onPointerDown={onPointerDown}
    >
      <div
        className={`post-it-pin absolute left-1/2 top-3 h-5 w-5 -translate-x-1/2 rounded-full border border-black/10 ${pinClassName}`}
      />
      <div className="flex-1 flex flex-col justify-between">
        {/* top part */}
        <div>
          <h2 className="text-xl font-semibold leading-tight flex items-center gap-2">
            {title}
          </h2>
          <p className="mt-3 mb-3 text-[#5f5a4f]">{description}</p>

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
              className="object-cover w-full md:w-72 border border-black/10"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectCard;
