import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import profileImg from "./assets/portfolioPhoto.PNG";
import ProjectCard from "./components/ProjectCard";


function App() {
  const projects = [
    {
      id: 1,
      title: "Pokédex App",
      description:
        "A Pokédex application that fetches Pokémon data from an external API and displays dynamic results.",
      link: "https://github.com/kiundraharville-prog/Pokedex.git"
    },
    {
      id: 2,
      title: "Level 2 Capstone Project",
      description:
        "A larger project showcasing frontend development, layout design, and application logic.",
      link: "https://github.com/kiundraharville-prog/Level-2-Capstone.git"
    },
    {
      id: 3,
      title: "Supabase Data Entry Form",
      description:
        "A data entry form connected to Supabase that saves user input into a database.",
      link: "https://github.com/kiundraharville-prog/Supabase-Data-Entry-Form.git"
    }
  ];

  return (
    <div className="page">
      <header className="header">
         <img
      src={profileImg}
      alt="Kiundra Harville"
      className="profile-img"
    />
        <h1>Kiundra Harville</h1>
        <p className="subtitle">
          Junior Web Developer • React • APIs • Supabase
        </p>
      </header>

      <section className="about">
        <h2>About Me</h2>
        <p>
          Hello! I'm Kiundra, from Raleigh, NC. I am studying to become a junior web developer building projects with JavaScript, React,
          APIs, and Supabase. I enjoy creating interactive applications and
          continuing to grow my full-stack development skills. This site is includes some of my projects I have created so far. Click the links below to check them out.
        </p>
      </section>

      <section>
        <h2>Projects</h2>
        <div className="grid">
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              link={project.link}
            />
          ))}
        </div>
      </section>
    </div>
  );
}

export default App;

