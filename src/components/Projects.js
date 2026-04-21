import React from "react";
// import "./projects.css";
import Ecommerce from "../assets/img/tungart7-warehouse-8540045.jpg";
import Restauranr from "../assets/img/brigitte182-ai-generated-8657567.jpg"
import Weather from "../assets/img/thedigitalartist-ai-generated-8719487.jpg"
const projects = [
  {
    title: "E-Commerce Website",
    description: "A fully responsive e-commerce application integrated with real REST APIs for dynamic product data, cart management, and seamless user experience.",
    image: Ecommerce,
    github: "https://github.com/Hesham-AI/E-commerce.git",
    demo: "https://hesham-ai.github.io/E-commerce/",
  },
  {
    title: "Restaurant Website",
    description: "A fully responsive restaurant web application built with a focus on user experience, showcasing menu items, offers, and an elegant modern design.",
    image: Restauranr,
    github: "https://github.com/Hesham-AI/Yummy.git",
    demo: "https://hesham-ai.github.io/Yummy/",
  },
  {
    title: "Weather App",
    description: "A real-time weather application that fetches live data from external APIs, allowing users to search and view current weather conditions for any city worldwide.",
    image: Weather,
    github: "https://github.com/Hesham-AI/weather-App.git",
    demo: "https://hesham-ai.github.io/weather-App/",
  },
];

export default function Projects() {
  return (
    <section className="projects" id="projects">
     <h2>Selected Projects</h2>
<p>
  Real-world applications I’ve built to demonstrate my skills in frontend development, API integration, and responsive UI design.
</p>
      <div className="projects-container">
        {projects.map((project, index) => (
          <div className="project-card" key={index}>
            
            <div className="project-img">
              <img src={project.image} alt={project.title} width="100%" />
            </div>

            <div className="project-content">
              <h4>{project.title}</h4>
              <p>{project.description}</p>

              <div className="project-links">
                <a href={project.github}    target="_blank"
      rel="noreferrer" >GitHub</a>


                <a href={project.demo} target="_blank"
      rel="noreferrer" >Live Demo</a>
              </div>
            </div>

          </div>
        ))}
      </div>
    </section>
  );
}