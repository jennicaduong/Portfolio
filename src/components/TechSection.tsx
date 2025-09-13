import React from "react";
import Carousel from "./TechCarousel";

const TechSection: React.FC = () => {
  return (
    <section className="bg-slate-200 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h3 className="text-2xl font-bold">technologies & tools</h3>
        <p className="mt-4 text-gray-600">
          Technologies and tools i've used - throughout the past years:
        </p>
        <Carousel />
      </div>
    </section>
  );
};

export default TechSection;
