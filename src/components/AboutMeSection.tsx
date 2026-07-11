import React from "react";

interface ProjectCardProps {
  title: string;
  description: React.ReactNode;
  imageUrl: string;
}

const ProjectCardLarge: React.FC<ProjectCardProps> = ({
  title,
  description,
  imageUrl,
}) => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <div className="rounded-[28px] bg-[#f6c8d2] p-4 sm:p-6">
        <div className="about-airmail-frame relative overflow-hidden rounded-[22px] bg-[#f8f2ec] p-7 sm:p-10 lg:p-12">
          <div className="grid gap-10 lg:grid-cols-[0.92fr_1.45fr] lg:items-start">
            <aside className="space-y-6 text-[#1c1e1d]">
              <div>
                <h2 className="max-w-sm text-4xl font-semibold leading-[0.96] sm:text-5xl">
                  {title}
                </h2>
              </div>

              <div className="space-y-5 text-lg">
                <div className="border-b border-[#2d3430]/30 pb-2">
                  Computer Science student
                </div>
                <div className="border-b border-[#2d3430]/30 pb-2">
                  Frontend and backend focus
                </div>
                <div className="border-b border-[#2d3430]/30 pb-2">
                  Trondheim / NTNU
                </div>
              </div>
            </aside>

            <div className="relative overflow-hidden rounded-[24px] bg-[#f7d5db] p-6 sm:p-8">
              <div className="grid gap-6 md:grid-cols-[220px_1fr] md:items-center">
                <div className="relative">
                  <img
                    src={imageUrl}
                    alt="Portrait"
                    className="mx-auto aspect-[4/5] w-full max-w-[220px] object-cover"
                  />
                </div>

                <div className="space-y-4 text-[#046b56]">
                  <div>
                    <h3 className="text-3xl font-semibold leading-tight sm:text-4xl">
                      Jennica Duong
                    </h3>
                    <p className="mt-1 text-xl font-medium text-[#06725c]">
                      Software developer
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="rounded-[18px] bg-[#f9f3ed] p-5 sm:p-6">
            <div className="prose prose-p:my-0 max-w-none text-lg leading-relaxed text-[#232b27] prose-p:text-[#232b27]">
              {description}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectCardLarge;
