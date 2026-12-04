import { Metadata } from "next";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Achievements } from "@/components/sections/Achievements";
import { Certifications } from "@/components/sections/Certifications";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { AviationInterests } from "@/components/sections/AviationInterests";
import { CadLab } from "@/components/cad-lab/ModelViewer";
import { 
  getProfile, 
  getAchievements, 
  getCertifications, 
  getProjects, 
  getSkills, 
  getAviationInterests,
  getCadModels,
  getCadCategories
} from "@/lib/data";

export const metadata: Metadata = {
  title: "Rahil Samant | Aerospace Engineering Portfolio",
  description: "Mechanical Engineering student at PCCOE, Pune aspiring to become an Aeronautical/Aerospace Engineer. Showcasing UAV projects, CAD designs, certifications, and aviation interests.",
};

export default async function HomePage() {
  const [
    profile,
    achievements,
    certifications,
    projects,
    skills,
    aviationInterests,
    cadModels,
    cadCategories
  ] = await Promise.all([
    getProfile(),
    getAchievements(),
    getCertifications(),
    getProjects(),
    getSkills(),
    getAviationInterests(),
    getCadModels(),
    getCadCategories(),
  ]);

  const profileData = profile || {
    name: "Rahil Samant",
    title: "Mechanical Engineering Student | Aspiring Aeronautical Engineer",
    tagline: "Engineering My Way Into The Skies",
    bio: "I'm a Mechanical Engineering student at PCCOE, Pune with a deep passion for aerospace engineering.",
    email: "rahil.samant@example.com",
    linkedin: "https://linkedin.com/in/rahil-samant",
    github: "https://github.com/rahil-samant",
    location: "Pune, Maharashtra, India",
    education: "PCCOE, Pune - Mechanical Engineering",
    field: "Aerospace Engineering",
  };

  return (
    <>
      <Navbar />
      <main className="flex-1" id="main-content">
        <Hero
          name={profileData.name}
          title={profileData.title}
          tagline={profileData.tagline}
          location={profileData.location}
          education={profileData.education}
        />
        <About
          bio={profileData.bio}
          education={profileData.education}
          field={profileData.field}
          ambitions={[
            "Become an Aeronautical Engineer at leading aerospace companies (Boeing, Airbus, Rolls-Royce, NASA, ISRO)",
            "Contribute to next-generation propulsion systems and sustainable aviation technologies",
            "Lead UAV/drone design projects for agricultural, surveillance, and research applications",
            "Publish research papers on aerodynamics, CFD, and advanced propulsion concepts",
            "Obtain Professional Engineer (PE) license and pursue Master's in Aerospace Engineering",
          ]}
          journey={[
            { year: "2021", title: "Started Mechanical Engineering", description: "Enrolled at PCCOE, Pune with focus on core mechanical principles", icon: "graduation" },
            { year: "2022", title: "Discovered Aerospace Passion", description: "Joined aerospace club, started learning CFD and propulsion fundamentals", icon: "rocket" },
            { year: "2023", title: "First UAV Project", description: "Built agricultural monitoring drone with multispectral imaging", icon: "target" },
            { year: "2024", title: "AutoCAD Certification & NCC", description: "Earned AICPE AutoCAD cert and NCC 'B' certificate with leadership role", icon: "award" },
            { year: "2025", title: "Advanced Projects", description: "Jet engine compressor design, custom flight controller, research papers", icon: "rocket" },
          ]}
        />
        <Achievements achievements={achievements} />
        <Certifications certifications={certifications} />
        <Projects projects={projects} />
        <Skills skills={skills} />
        <AviationInterests interests={aviationInterests} />
        <CadLab models={cadModels} categories={cadCategories} />
      </main>
      <Footer
        name={profileData.name}
        email={profileData.email}
        linkedin={profileData.linkedin}
        github={profileData.github}
        location={profileData.location}
      />
    </>
  );
}