import React from "react";

const WorkSection: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
      <h2 className="text-3xl font-bold mb-6 mt-32 text-[#1c1e1d]">work experience</h2>
      <div className="rounded-[28px] bg-[#f6c8d2] p-6 sm:p-8">
        <article className="rounded-[24px] bg-[#f8f2ec] p-6 sm:p-8 text-[#1f2522]">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-[#046b56]">
                Software Developer Intern
              </h3>
              <p className="mt-1 text-lg font-medium text-[#06725c]">
                Bekk
              </p>
            </div>
            <p className="text-base sm:text-lg text-[#2b3430]">Summer 2026</p>
          </div>

          <p className="mt-5 text-lg leading-relaxed text-[#232b27]">
            - Worked on a project at VG (Schibsted)
            <br />  
            - Helped develop an AI native news app (VG-X), focusing on gamification and user engagement
            <br />
            - Collaborated with a team of developers, designers, and product managers to deliver high-quality features
          </p>
        </article>
      </div>
    </section>
  );
};

export default WorkSection;
