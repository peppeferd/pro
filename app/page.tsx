"use client";
import Aos from "aos";
import "aos/dist/aos.css";
import React from "react";
import image1 from "../public/assets/ima1 (1).png";
import image2 from "../public/assets/ima2.png";
import "../components/Home.css";
import { Festive, Turret_Road } from "next/font/google";
import { FaWhatsapp } from "react-icons/fa";

const firstFont = Turret_Road({
  subsets: ["latin"],
  weight: ["400"],
});
const secondFont = Festive({
  subsets: ["latin"],
  weight: ["400"],
});

const Home = () => {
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
        <div
          data-aos="fade-down"
          className={`${firstFont.className} md:text-6xl text-4xl font-bold text-center text-black bg-amber-200 border-2 border-black rounded-lg md:p-4 md:m-4 md:w-fit md:mx-auto p-4 m-4`}
        >
          Benvenuto o benvenuta!
        </div>

        <div className="md:grid md:grid-cols-3 md:gap-4 md:mt-12 py-12 flex flex-col gap-4">
          <div
            data-aos="zoom-in-down"
            className={`${firstFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4`}
          >
            <img
              src={image1.src}
              alt="Immagine 1"
              className="md:w-[80%] md:h-[80%] w-full h-full object-cover rounded-lg mx-auto"
            />
          </div>
          <div
            data-aos="zoom-in-up"
            className={`${firstFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4`}
          >
            Qui troverai una selezione dei miei lavori più significativi, che
            dimostrano la mia capacità di affrontare sfide complesse e di
            fornire risultati di alta qualità. Spero che il mio portfolio ti dia
            un'idea chiara delle mie competenze e della mia passione per lo
            sviluppo web.
          </div>
          <div
            data-aos="zoom-in-down"
            className={`${firstFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4`}
          >
            <img
              src={image2.src}
              alt="Immagine 2"
              className="md:w-[80%] md:h-[80%] w-full h-full object-cover rounded-lg mx-auto"
            />
          </div>
        </div>
        <FaWhatsapp />
      </div>
    </div>
  );
};

export default Home;
