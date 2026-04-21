// import React, { useEffect } from 'react'
// import { Nav ,Container , Navbar } from 'react-bootstrap'
// import { useState } from 'react'




// export default function NavbarComponent() {
// const [activeLink, setActiveLink] = useState('home');
// const [scrolled, setScrolled] = useState(false);
// function uppdatActivLink(value){
//   setActiveLink(value);
// }
// useEffect(()=>{
//   const onScroll = () =>{
//     if(window.scrollY > 50){
//       setScrolled(true);
//     } else {
//       setScrolled(false);
//     }
//   };

//   window.addEventListener('scroll', onScroll);

//   return () => {
//     window.removeEventListener('scroll', onScroll);
//   };
// }, []);

//   return (
//  <Navbar expand="lg" className={scrolled ? "scrolled" : ""}>
//       <Container>
          
//         <Navbar.Brand href="#home">
//     <svg width="40" height="40" viewBox="0 0 140 140" xmlns="http://www.w3.org/2000/svg">
//   <defs>
//     <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
//       <stop offset="0%" stop-color="#6366f1"/>
//       <stop offset="100%" stop-color="#22c55e"/>
//     </linearGradient>
//   </defs>

//   <rect width="140" height="140" rx="30" fill="url(#g)"/>

//   <text x="50%" y="55%" text-anchor="middle"
//         fill="white" font-size="38" font-family="Arial">
//     R
//   </text>

//   <text x="50%" y="80%" text-anchor="middle"
//         fill="white" font-size="12">
//     React Developer
//   </text>
// </svg>
// </Navbar.Brand>
//         <Navbar.Toggle aria-controls="basic-navbar-nav" >
//           <span className='navbar-toggler-icon'></span>
//         </Navbar.Toggle>
//         <Navbar.Collapse id="basic-navbar-nav">
//           <Nav className="me-auto">
//             <Nav.Link href="#home" onClick={()=>{
//                 uppdatActivLink("home")
//             }} className={activeLink === 'home' ? 'active navbar-link' : 'navbar-link'}>Home
//             </Nav.Link>
          
//             <Nav.Link  href="#skills" onClick={()=>{
//                 uppdatActivLink("skills")
//             }} className={activeLink === 'skills' ? 'active navbar-link' : 'navbar-link'}>Skills
//             </Nav.Link>
           
           
//             <Nav.Link href="#projects" onClick={()=>{
//                 uppdatActivLink("projects")
//             }} className={activeLink === 'projects' ? 'active navbar-link' : 'navbar-link'}>Projects
//             </Nav.Link>
//           </Nav>

     
        
      
//         </Navbar.Collapse>
//       </Container>
//     </Navbar>
//   )
// }
// 
import "../components/Navbar.css"
import React, { useEffect, useState, useRef } from "react";
import { Nav, Container, Navbar } from "react-bootstrap";

export default function NavbarComponent() {
  const [activeLink, setActiveLink] = useState("home");
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);

  const lastScrollY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // background change
      setScrolled(currentScrollY > 50);

      // hide / show logic
      if (currentScrollY > lastScrollY.current && currentScrollY > 120) {
        setHidden(true); // scrolling down
      } else {
        setHidden(false); // scrolling up
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const updateLink = (value) => setActiveLink(value);

  return (
    <Navbar
      expand="lg"
      fixed="top"
      className={`custom-navbar ${scrolled ? "scrolled" : ""} ${
        hidden ? "hidden" : ""
      }`}
    >
      <Container>
        <Navbar.Brand href="#home" className="logo">
          <span>H</span>esham
        </Navbar.Brand>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="ms-auto nav-links">
            <Nav.Link
              href="#home"
              onClick={() => updateLink("home")}
              className={activeLink === "home" ? "active" : ""}
            >
              Home
            </Nav.Link>

            <Nav.Link
              href="#skills"
              onClick={() => updateLink("skills")}
              className={activeLink === "skills" ? "active" : ""}
            >
              Skills
            </Nav.Link>

            <Nav.Link
              href="#projects"
              onClick={() => updateLink("projects")}
              className={activeLink === "projects" ? "active" : ""}
            >
              Projects
            </Nav.Link>
<div className="nav-actions">
  {/* CV Button */}
  <a href="/assets/docs/My_CV.pdf" download className="cv-btn">
    Download CV
  </a>

  {/* Social Icons */}
  <div className="social-icons">
    <a
      href="https://github.com/Hesham-AI?tab=repositories"
      target="_blank"
      rel="noreferrer"
      aria-label="github"
    >
      <i className="fa-brands fa-github"></i>
    </a>

    <a
      href="https://www.linkedin.com/in/hesham-alaa-846099241/"
      target="_blank"
      rel="noreferrer"
      aria-label="linkedin"
    >
      <i className="fa-brands fa-linkedin"></i>
    </a>

    <a href="mailto:heshamalaa5787@gmail.com" aria-label="email">
      <i className="fa-solid fa-envelope"></i>
    </a>
  </div>
</div>



          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}