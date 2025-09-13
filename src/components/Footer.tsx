import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-900 text-gray-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-sm">
        <p>
          © JENNICA DUONG – Oslo & Trondheim |{" "}
          <a
            href="mailto:duong.jennica@gmail.com"
            className="text-blue-400 hover:underline"
          >
            duong.jennica@gmail.com
          </a>
        </p>
      </div>
    </footer>
  );
};

export default Footer;
