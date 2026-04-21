// // import React from 'react'
// import { Container, Row ,Col } from 'react-bootstrap'
// import { React,useState, useEffect } from 'react'
// import headerImg from '../assets/img/suttlemedia-ai-generated-8567610.jpg'
// // import ContactButton from './Contacts'




// export default function Banner() {
// const [showAlert, setShowAlert] = useState(false);
// const [loopNum, setLoopNum] = useState(0);
// const [isDeleting, setIsDeleting] = useState(false);
// const toRotate = [ "Web Developer", "Frontend Developer", "UI/UX Designer" ];
// const [text, setText] = useState('');
// const [delta, setDelta] = useState(300 - Math.random() * 100);
// const period = 2000;


// useEffect(() => {
//   const ticker = setInterval(() => {
//     tick();
//   }, delta);

//   return () => { clearInterval(ticker)};
// }, [text]);




//     const tick = () => {

//         let i = loopNum % toRotate.length;
//         let fullText = toRotate[i];
//         let updatedText = isDeleting ? fullText.substring(0, text.length - 1) : fullText.substring(0, text.length + 1);

//         setText(updatedText);

//         if (isDeleting) {
//             setDelta(prevDelta => prevDelta / 2);
//         }
//         if (!isDeleting && updatedText === fullText) {
//             setIsDeleting(true);
//             setDelta(period);
//         } else if (isDeleting && updatedText === '') {
//             setIsDeleting(false);
//             setLoopNum(loopNum + 1);
//             setDelta(500);
//         }

//     }


//   return (
//     <section className="banner" id="home">

//         <Container>
// <Row className="align-items-center">
//     {/* left side */}
// <Col xs={12} md={6} xl={7}>
// <span className="tagline ">Welcome to my Portfolio</span>
// <h1>{`Hi! I'm Hesham `} <span className="wrap">{text}</span></h1>
// <p>Frontend Developer with 5 years of experience building modern, responsive, and high-performance web applications.</p>
// <button className='btn' onClick={() => {
//   setShowAlert(true);

//   setTimeout(() => {
//     setShowAlert(false);
//   }, 6000);
// }}>
//   Let’s Connect
//   <i className="fa-solid fa-arrow-right p-2"></i>
// </button>
// </Col>


// {/* right side */}
// <Col xs={12} md={6} xl={5}>
// <img src={headerImg} alt="Header Img" width="60%"/>
// </Col>



// </Row>


//         </Container>
// {showAlert && (
//   <div className="custom-alert">
//     📞 +20 1025910776<br />
//     📧 heshamalaa5787@gmail.com
//   </div>
// )}
//     </section>
//   )
// }



// moderd 

// import Particles from "react-tsparticles";
import '../components/Banner.css'

import { Container, Row, Col } from "react-bootstrap";
import { useState, useEffect } from "react";
import headerImg from "../assets/img/photo_5996637694232038379_y.jpg";

export default function Banner() {
  const [showAlert, setShowAlert] = useState(false);
  const [loopNum, setLoopNum] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const [delta, setDelta] = useState(200);

  const toRotate = ["Web Developer", "Frontend Developer", "UI/UX Designer"];
//   const period = 1800;

  useEffect(() => {
    const ticker = setInterval(() => {
      tick();
    }, delta);

    return () => clearInterval(ticker);
  });

  const tick = () => {
    const i = loopNum % toRotate.length;
    const fullText = toRotate[i];

    const updatedText = isDeleting
      ? fullText.substring(0, text.length - 1)
      : fullText.substring(0, text.length + 1);

    setText(updatedText);

    if (!isDeleting && updatedText === fullText) {
      setIsDeleting(true);
      setDelta(80);
    } else if (isDeleting && updatedText === "") {
      setIsDeleting(false);
      setLoopNum((prev) => prev + 1);
      setDelta(150);
    }
  };

  const handleContact = () => {
    setShowAlert(true);
    setTimeout(() => setShowAlert(false), 4000);
  };

  return (
    <section className="banner" id="home">
      <Container>
   
        <Row className="align-items-center">
          {/* LEFT */}
          <Col xs={12} md={6} xl={7}>
            <span className="tagline">Welcome to my Portfolio</span>

            <h1 >
              Hi! I'm Hesham <span className="wrap">{text}</span>
            </h1>

            <p >
           Front-End Developer with 5 years of 
           experience in React and Angular, 
           focused on building fast, responsive, 
           and user-friendly web applications.
            </p>

            <button className="hero-btn" onClick={handleContact}>
              Let’s Connect
              <i className="fa-solid fa-arrow-right"></i>
            </button>
          </Col>

          {/* RIGHT */}
          <Col xs={12} md={6} xl={5} className="text-center">
            <img src={headerImg} alt="header" className="hero-img" />
          </Col>
        </Row>
      </Container>

      {/* CUSTOM TOAST */}
      <div className={`toast-box ${showAlert ? "show" : ""}`}>
        <h4>📞 My Contact</h4>
        <p>+20 1025910776</p>
        <p>📧 heshamalaa5787@gmail.com</p>
      </div>
    </section>
  );
}