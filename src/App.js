// import logo from './logo.svg';
// import Navbar from './components/Navbar';
// import {  Navbar } from 'react-bootstrap';
import React from 'react';
import NavbarComponent from './components/NavbarComponent';
import './App.css';
import Banner from './components/Banner';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Footer from './components/Footer';
import { useEffect, useState } from "react";
import Loading from './components/Loading';
// import EasterEgg from './components/EasterEgg';
function App() {
    const [loading, setLoading] = useState(true);
     const [fadeOut, setFadeOut] = useState(false);
 useEffect(() => {
    // بعد 2.5 ثانية نبدأ الفيد أوت
    const fadeTimer = setTimeout(() => {
      setFadeOut(true);
    }, 2500);

    // بعد 3 ثواني نختفي نهائي
    const removeTimer = setTimeout(() => {
      setLoading(false);
    }, 3000);

    return () => {
      clearTimeout(fadeTimer);
      clearTimeout(removeTimer);
    };
  }, []);





  return (
    
    <div className="App">
   

{loading ? <Loading fadeOut={fadeOut} />  :


<div>
  
  <NavbarComponent  />
<Banner/>

<Skills/>
<Projects/>
<Footer/> 
  </div>}
    </div>
  );
}

export default App;
