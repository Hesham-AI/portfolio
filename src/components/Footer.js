import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope, FaArrowUp } from "react-icons/fa";
import { motion } from "framer-motion";
import "../components/Footer.css";
export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  };

  return (
    <footer className="footer">
      <Container>
        <Row>

          {/* About */}
          <Col md={4}>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h4 className="logo">Hesham.</h4>
              <p>
                Frontend Developer passionate about building modern, fast, 
                and responsive web applications using React.
              </p>
            </motion.div>
          </Col>

          {/* Links */}
          <Col md={4}>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h5>Quick Links</h5>
              <ul className="footer-links">
                <li><a href="#home">Home</a></li>
                <li><a href="#skills">Skills</a></li>
                <li><a href="#projects">Projects</a></li>
                <li><a href="#contact">Contact</a></li>
              </ul>
            </motion.div>
          </Col>

          {/* Contact */}
          <Col md={4}>
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 1 }}
            >
              <h5>Contact</h5>
              <p><FaEnvelope /> heshamalaa5787@gmail.com</p>

              <div className="social-icons">

                  <a
      href="https://github.com/Hesham-AI?tab=repositories"
      target="_blank"
      rel="noreferrer"
      aria-label="github"
    >
      <FaGithub />
    </a>


                <a
      href="https://www.linkedin.com/in/hesham-alaa-846099241/"
      target="_blank"
      rel="noreferrer"
      aria-label="linkedin"
    >
      <FaLinkedin />
    </a>
                <a
      href="https://www.facebook.com/hesham.alaa.946954"
      target="_blank"
      rel="noreferrer"
      aria-label="facebook"
    >
      <FaFacebook />
    </a>
              </div>
            </motion.div>
          </Col>

        </Row>

        {/* Bottom */}
        <Row className="footer-bottom">
          <Col md={6}>
            <p>© {new Date().getFullYear()} Hesham. All rights reserved.</p>
          </Col>

            <Col md={4} className="text-center text-md-end">
            <button className="top-btn" onClick={scrollToTop}>
              <FaArrowUp />
            </button>
          </Col>
        </Row>

      </Container>
    </footer>
  );
}