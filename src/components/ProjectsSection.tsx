import React, { useState, useEffect } from "react";
import ProjectCard from "./ProjectCard";
import onlineImage from "../assets/images/online.png";
import appEventImage from "../assets/images/appEvent.png";
import portfolioImage from "../assets/images/portfolio.png";
import movielibraryImage from "../assets/images/frontpage-v1.png";
import wikiImage from "../assets/images/wiki.png";
import hotelImage from "../assets/images/hotel.png";

const projects = [
  {
    title: "Online Linjeforening for informatikk",
    description:
      "Online NTNU is the official website of the informatics student association at NTNU Trondheim. It serves as a hub where students can find information about events, job opportunities, and association activities, as well as a contact point for companies and contributors.",
    imageUrl: onlineImage,
    githubUrl: "https://github.com/dotkom/monoweb",
    siteUrl: "https://online.ntnu.no/",
    technologies: ["React", "CSS", "Javascript", "Typescript", "Tailwind"],
  },
  {
    title: "AppEvent",
    description:
      "Project from TDT4140: AppEvent is designed to simplify event planning and participation. It allows users to create, manage, and join both public and private events with ease. The app provides tools for discovering new events, tracking attendees, and engaging through comments. With search and filter options, finding the right event is effortless",
    imageUrl: appEventImage,
    githubUrl: "https://github.com/jennicaduong/AppEvent",
    technologies: ["React", "CSS", "Typescript", "Vite"],
  },
  {
    title: "My Portfolio website",
    description:
      "My Portfolio website as a personal project made for fun to showcase my skills, projects and creativity!",
    imageUrl: portfolioImage,
    githubUrl: "https://github.com/jennicaduong/portfolio",
    siteUrl: "",
    technologies: ["React", "Typescript", "Vite", "Tailwind"],
  },
  {
    title: "Online Wiki",
    description:
      "Online Wiki is an open-source knowledge base used by informatics students to share, organize, and access information about the Linjeforening's activities, groups, projects, and resources.",
    imageUrl: wikiImage,
    githubUrl: "https://github.com/dotkom/wiki",
    siteUrl: "https://wiki.online.ntnu.no/",
    technologies: ["Astro", "MDX_Markdown", "Javascript", "Typescript", "CSS"],
  },
  {
    title: "MovieLibrary",
    description:
      "Project from IT1901: The Movie Library application is designed to assist librarians in maintaining an organized system for managing movie lending. It serves as both a self-checkout and self-check-in platform for liberian to handle borrow or return movies.",
    imageUrl: movielibraryImage,
    githubUrl: "https://github.com/jennicaduong/movie-library-IT1901",
    technologies: ["Java", "Springboot", "Maven"],
  },
  {
    title: "Hotelbooking app",
    description:
      "Project from TDT4100 (object-oriented programming for first-year students): HotelProjectApp is a hotel booking application that allows users to select a hotel chain, location, room, and specify the number of guests before booking.",
    imageUrl: hotelImage,
    githubUrl: "https://github.com/jennicaduong/hotelbooking-app-TDT4100",
    technologies: ["Java", "JUnit"],
  },
];

const ProjectsSection: React.FC = () => {
  const [visibleCount, setVisibleCount] = useState(0);
  const [increment, setIncrement] = useState(3);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 640) {
        setIncrement(2);
      } else {
        setIncrement(3);
      }
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (window.innerWidth < 640) {
      setVisibleCount(2);
    } else {
      setVisibleCount(3);
    }
  }, []);

  const handleViewMore = () => {
    setVisibleCount((prev) => Math.min(prev + increment, projects.length));
  };

  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
      <h2 className="text-3xl font-bold mb-6">my projects</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {projects.slice(0, visibleCount).map((p, index) => (
          <ProjectCard
            key={index}
            title={p.title}
            description={p.description}
            imageUrl={p.imageUrl}
            githubUrl={p.githubUrl}
            siteUrl={p.siteUrl}
            technologies={p.technologies}
          />
        ))}
      </div>

      {visibleCount < projects.length && (
        <div className="flex justify-center mt-6">
          <button
            onClick={handleViewMore}
            className="px-6 py-3 bg-slate-200 text-gray-700 rounded hover:bg-gray-300 transition"
          >
            view more
          </button>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
