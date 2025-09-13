import React from "react";
import bigLogo from "../assets/images/bigLogo.png";

const MainPromo: React.FC = () => {
  return (
    <div className="flex flex-col items-center p-4 mt-20">
      <img
        src={bigLogo}
        alt="Me"
        className="w-[85%] sm:w-[70%] md:w-[60%] m-2 object-cover"
      />
      <p className="font-normal text-center">
        Computer Science student @ NTNU
        <br />
        - loves reading, knitting, drawing & learning new things
        <br />- hates moths...
      </p>
    </div>
  );
};

export default MainPromo;
