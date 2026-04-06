import Hero from "@/components/Hero";
import NavBar from "@/components/NavBar";
import ProjectCard from "@/components/ProjectCard";
import Image from "next/image";

export default function Home() {
  return (
    <div>
      
      {/* <NavBar/> */}
      <Hero/>
      <ProjectCard/>
    </div>
  );
}
