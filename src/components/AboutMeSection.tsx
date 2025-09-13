import React from "react";

interface ProjectCardProps {
  title: string;
  description: React.ReactNode;
  imageUrl: string;
}

const ProjectCardLarge: React.FC<ProjectCardProps> = ({
  description,
  imageUrl,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-6">about me</h2>
      <div className="bg-gray-800 text-white rounded-2xl p-8 flex flex-col md:flex-row gap-6 shadow-2xl m-5">
        {/* Image section */}
        <div className="flex-shrink-0 md:w-96 w-full">
          <img
            src={imageUrl}
            className="rounded-2xl w-full h-64 md:h-full object-cover"
          />
        </div>

        {/* Text section */}
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <div>
              {description}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCardLarge;
