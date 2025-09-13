import React from "react";
import githubIcon from "../assets/icons/github.png";
import linkedinIcon from "../assets/icons/linkedin-2.png";
import gmailIcon from "../assets/icons/gmail.png";

const partners = [
  {
    id: 1,
    name: "Linkedin",
    logo: linkedinIcon,
    url: "https://www.linkedin.com/in/jennica-duong-0482a829a/",
  },
  {
    id: 2,
    name: "GitHub",
    logo: githubIcon,
    url: "https://github.com/jennicaduong",
  },
  {
    id: 3,
    name: "Gmail",
    logo: gmailIcon,
    url: "mailto:duong.jennica@gmail.com",
  },
];

const PartnersFooter: React.FC = () => {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h4 className="text-center text-gray-600 font-semibold mb-6">
        contact me!
      </h4>
      <div className="flex flex-wrap justify-center items-center gap-8">
        {partners.map((p) => (
          <a key={p.id} href={p.url} target="_blank" rel="noopener noreferrer">
            <img
              src={p.logo}
              alt={p.name}
              className="h-7 grayscale hover:grayscale-0 transition"
            />
          </a>
        ))}
      </div>
    </section>
  );
};

export default PartnersFooter;
