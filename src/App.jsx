import "./App.css";
import Hero from "./components/Hero";
import AboutMe from "./components/AboutMe";
import Skills from "./components/Skills";
import Header from "./components/Header";
import Projects from "./components/Projects";
import Certifications from "./components/Educations";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import Pointer from "./components/Pointer";
import Background from "./components/Background";
import Socials from "./components/Social";
import WorkExperience from "./components/WorkExperience";

export default function NovaPortfolio() {
  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-400">
      {/* pointer */}
      <Pointer />

      {/* Background */}
      <Background />

      <div className="relative container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <Header />

        {/* Main Content */}
        <main className="grid grid-cols-12 gap-8 py-6">
          {/* Hero Section */}
          <Hero />

          {/* About Section */}
          <AboutMe />

          {/* Skills Section */}
          <Skills />

          <WorkExperience />

          {/* Socials Section */}
          <Socials />

          {/* Projects Section */}
          <Projects />

          {/* Certifications Section */}
          <Certifications />

          {/* Contact Section */}
          <Contact />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
}
