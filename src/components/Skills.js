// import React from 'react'
// import { Col, Container, Row } from 'react-bootstrap';
// import Carousel from "react-multi-carousel";
// import "react-multi-carousel/lib/styles.css";
// import Loader from './Loader';

// export default function Skills() {

//   const responsive = {
//     superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
//     desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
//     tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
//     mobile: { breakpoint: { max: 464, min: 0 }, items: 1 }
//   };

//   return (
//     <section className="skill" id="skills">
//       <Container>
//         <Row>
//           <Col>
//             <div className="skill-bx">

//              <h2>Technical Skills</h2>
// <p>
//   Leveraging 5+ years of experience to craft responsive, user-focused, and performance-driven web applications using modern frontend technologies.
// </p>

//               <Carousel 
//                 responsive={responsive} 
//                 infinite={true} 
//                 autoPlay={true}
//                 autoPlaySpeed={2000}
//                 arrows={false}
//                 showDots={true}
//                 className="skill-slider"
//               >

//                 <div className="skill-item">
//                   <h5>Next.js</h5>
//                   <Loader target={90} />
//                 </div>

//                 <div className="skill-item">
//                   <h5>React.js</h5>
//                   <Loader target={95} />
//                 </div>

//                 <div className="skill-item">
//                   <h5>JavaScript (ES6+)</h5>
//                   <Loader target={95} />
//                 </div>

//                 <div className="skill-item">
//                   <h5>CSS, Tailwind, Bootstrap ,Sass , SCSS</h5>
//                   <Loader target={98} />
//                 </div>

//                 <div className="skill-item">
//                   <h5>Redux / Zustand</h5>
//                   <Loader target={90} />
//                 </div>

//                 <div className="skill-item">
//                   <h5>APIs, Performance, SEO</h5>
//                   <Loader target={95} />
//                 </div>

//                 <div className="skill-item mb-5">
//                   <h5>CSS</h5>
//                   <Loader target={98} />
//                 </div>

//               </Carousel>

//             </div>
//           </Col>
//         </Row>
//       </Container>
//     </section>
//   )
// }



// 
import "../components/Skills.css";

import React from "react";
import { Col, Container, Row } from "react-bootstrap";
import Carousel from "react-multi-carousel";
import "react-multi-carousel/lib/styles.css";
import Loader from "./Loader";

export default function Skills() {
  const responsive = {
    superLargeDesktop: { breakpoint: { max: 4000, min: 3000 }, items: 5 },
    desktop: { breakpoint: { max: 3000, min: 1024 }, items: 3 },
    tablet: { breakpoint: { max: 1024, min: 464 }, items: 2 },
    mobile: { breakpoint: { max: 464, min: 0 }, items: 1 },
  };

  const skills = [
    { name: "Next.js", value: 90 },
    { name: "React.js", value: 95 },
    { name: "JavaScript (ES6+)", value: 95 },
    { name: "CSS / Tailwind / Bootstrap / Sass", value: 98 },
    { name: "Redux / Zustand", value: 90 },
    { name: "APIs / Performance / SEO", value: 95 },
  ];

  return (
    <section className="skills-section" id="skills">
      <Container>
        <Row>
          <Col>
            <div className="skills-box">
              <h2>Technical Skills</h2>

              <p>
                5+ years building modern, scalable and high-performance frontend
                applications using cutting-edge technologies.
              </p>

              <Carousel
                responsive={responsive}
                infinite={true}
                autoPlay={true}
                autoPlaySpeed={2200}
                arrows={false}
                showDots={true}
                className="skills-slider"
              >
                {skills.map((skill, i) => (
                  <div className="skill-card" key={i}>
                    <h5>{skill.name}</h5>
                    <Loader target={skill.value} />
                  </div>
                ))}
              </Carousel>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
}