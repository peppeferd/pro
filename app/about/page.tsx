"use client";
import "../../components/About.css";
import Aos from "aos";
import "aos/dist/aos.css";
import { Fenix, Festive, Turret_Road } from "next/font/google";
import image1 from "../../public/assets/imag3 (1).png";
import React from "react";
import { FaWhatsapp } from "react-icons/fa";
const firstFont = Turret_Road({
  subsets: ["latin"],
  weight: ["400"],
});
const secondFont = Festive({
  subsets: ["latin"],
  weight: ["400"],
});
const About = () => {
  React.useEffect(() => {
    Aos.init();
  }, []);
  return (
    <div>
      <div className="text-4xl fixed bottom-4 right-4 z-50 bg-green-50 rounded-full p-4 shadow-lg hover:scale-110 transition-transform duration-300 cursor-pointer">
        <a
          href="https://wa.me/393890213252"
          target="_blank"
          rel="noopener noreferrer"
        >
          <FaWhatsapp />
        </a>
      </div>
      <div>
        <div data-aos="zoom-in-down">
          <img src={image1.src} alt="Immagine 1" className="mx-auto" />
        </div>
        <div
          data-aos="zoom-in-up"
          className={`${firstFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4 mb-24`}
        >
          Ho svolto diversi progetti, sia personali che professionali, che mi
          hanno permesso di acquisire competenze in vari ambiti dello sviluppo
          web. Questi progetti spaziano dalla creazione di siti web statici e
          dinamici, all'implementazione di funzionalità interattive, fino alla
          gestione di database e all'integrazione di API esterne. Ogni progetto
          ha rappresentato una sfida unica, che mi ha permesso di crescere come
          sviluppatore e di affinare le mie capacità tecniche e creative.
        </div>
      </div>
    </div>
  );
};

export default About;
