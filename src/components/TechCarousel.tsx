import React from "react";
import css from "../assets/images/css.png";
import github from "../assets/icons/github.png";
import html from "../assets/images/html.png";
import java from "../assets/images/java.png";
import javascript from "../assets/images/javascript.png";
import python from "../assets/images/python.png";
import react from "../assets/images/react.png";
import typescript from "../assets/images/typescript.png";
import tailwind from "../assets/images/tailwind.png";
import vite from "../assets/images/vite.png";
import sqlite from "../assets/images/sqlite.png";
import firebase from "../assets/images/firebase.png";
import springboot from "../assets/images/springboot.png";
import maven from "../assets/images/maven.png";

const items = [
  { name: "GitHub", imageUrl: github },
  { name: "HTML", imageUrl: html },
  { name: "CSS", imageUrl: css },
  { name: "Java", imageUrl: java },
  { name: "Javascript", imageUrl: javascript },
  { name: "Python", imageUrl: python },
  { name: "React", imageUrl: react },
  { name: "Typescript", imageUrl: typescript },
  { name: "Tailwind", imageUrl: tailwind },
  { name: "Vite", imageUrl: vite },
  { name: "Sqlite", imageUrl: sqlite },
  { name: "Firebase", imageUrl: firebase },
  { name: "Springboot", imageUrl: springboot },
  { name: "Maven", imageUrl: maven },
];

const Carousel: React.FC = () => {
  return (
    <div className="flex items-center relative">
      {/* scrollable content */}
      <div className="overflow-x-auto py-6 flex-1">
        <div className="flex gap-3 sm:gap-6 px-4">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex-shrink-0 flex flex-col items-center w-24 sm:w-32 transition-transform transform hover:scale-110"
            >
              <img
                src={item.imageUrl}
                alt={item.name}
                className="w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover border-2 border-gray-300 filter grayscale hover:grayscale-0 transition-all duration-300"
              />
              <p className="mt-2 text-center font-medium text-sm sm:text-base">
                {item.name}
              </p>
            </div>
          ))}
        </div>
      </div>

      <p className="ml-6 sm:ml-9 text-gray-500 text-sm text-center whitespace-nowrap hidden sm:block">
        Swipe to see more →
      </p>

      {/* optional: only show arrow on mobile */}
      <p className="ml-6 sm:ml-9 text-gray-500 text-sm text-center whitespace-nowrap sm:hidden">
        →
      </p>
    </div>
  );
};

export default Carousel;
