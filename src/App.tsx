import React from "react";
import Navbar from "./components/Navbar";
import ProjectsSection from "./components/ProjectsSection";
import ContactsFooter from "./components/ContactsFooter";
import Footer from "./components/Footer";
import AboutMe from "./components/AboutMeSection";
import MainPromo from "./components/MainPromo";
import WorkSection from "./components/WorkSection";
import me from "./assets/images/me.png";

const App: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1 space-y-16 mt-8">
        <MainPromo />
        <div id="about">
          <AboutMe
            title={"about me"}
            description={
              <div className="space-y-4">
                <p>Hi!</p>
                <p>
                  My name is Jennica and im a Computer Science student at NTNU
                  (Norwegian University of Science and Technology).
                </p>
                <p>
                  I'm currently in my fourth year and am really interested in
                  both the frontend and backend aspects of developing useful and
                  visually pleasing solutions.
                </p>
                <p>
                  I've had a ton of group-based projects both through courses
                  i've taken and through being a part of the 'Linjeforening
                  Onlines' technical team, developing web-solutions to fellow
                  informatics students.
                </p>
              </div>
            }
            imageUrl={me}
          />
        </div>
        <ProjectsSection />
        <div id="work experience">
          <WorkSection />
        </div>
      </main>
      <div id="contact">
        <ContactsFooter />
      </div>
      <Footer />
    </div>
  );
};

export default App;
