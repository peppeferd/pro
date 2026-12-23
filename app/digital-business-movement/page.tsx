"use client";
import React from "react";
import Aos from "aos";
import "aos/dist/aos.css";
import "../../components/DigitalBusinessMovement.css";
import { Festive, Jaro, Syncopate, Ultra, Unkempt } from "next/font/google";
import { TbHandClick } from "react-icons/tb";
import { IoMdLink } from "react-icons/io";
import { FaWhatsapp } from "react-icons/fa";

const firstFont = Festive({
  subsets: ["latin"],
  weight: ["400"],
});
const secondFont = Jaro({
  subsets: ["latin"],
  weight: ["400"],
});
const thirdFont = Ultra({
  subsets: ["latin"],
  weight: ["400"],
});
const fourthFont = Syncopate({
  subsets: ["latin"],
  weight: ["400"],
});
const fifthFont = Unkempt({
  subsets: ["latin"],
  weight: ["400"],
});
const DigitalBusinessMovement = () => {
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
          data-aos="zoom-in-up"
          className={`${fifthFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4 mb-24 mt-24`}
        >
          Ho svolto diversi progetti, sia personali che professionali, che mi
          hanno permesso di acquisire competenze in vari ambiti dello sviluppo
          web. Questi progetti spaziano dalla creazione di siti web statici e
          dinamici, all'implementazione di funzionalità interattive, fino alla
          gestione di database e all'integrazione di API esterne. Ogni progetto
          ha rappresentato una sfida unica, che mi ha permesso di crescere come
          sviluppatore e di affinare le mie capacità tecniche e creative.
        </div>
        <div className="flex flex-col gap-4">
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="https://www.dbmitaliaspa.it/"
              target="_blank"
              className={`${secondFont.className} hover:text-black`}
            >
              DBM Italia Homepage
            </a>
            <a
              className={`${secondFont.className} hover:text-black`}
              href="https://www.dbmitaliaspa.it/"
              target="_blank"
            >
              <TbHandClick className="mt-1  bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/Condizionigeneralidinoleggio14.6.2024.pdf"
              download="Condizionigeneralidinoleggio14.6.2024.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Condizioni generali di noleggio
            </a>
            <a
              href="/Condizionigeneralidinoleggio14.6.2024.pdf"
              download="Condizionigeneralidinoleggio14.6.2024.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/DocumentosulMining.pdf"
              download="DocumentosulMining.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Documento sul mining
            </a>
            <a
              href="/DocumentosulMining.pdf"
              download="DocumentosulMining.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="mt-1 bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/InfoBookDBM.pdf"
              download="InfoBookDBM.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Info Book DBM
            </a>
            <a
              href="/InfoBookDBM.pdf"
              download="InfoBookDBM.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="mt-1 bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/LegalOpinionAvvAmato.pdf"
              download="LegalOpinionAvvAmato.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Legal Opinion - Avvocato Amato
            </a>
            <a
              href="/LegalOpinionAvvAmato.pdf"
              download="LegalOpinionAvvAmato.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="mt-1 bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/OpinioneLegaleLEXIFY.pdf"
              download="OpinioneLegaleLEXIFY.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Legal Opinion - LEXIFY
            </a>
            <a
              href="/OpinioneLegaleLEXIFY.pdf"
              download="OpinioneLegaleLEXIFY.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="mt-1 bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
          <div
            data-aos="zoom-in-up"
            className="items-center flex flex-row gap-3 text-center md:text-2xl text-xl p-4 mx-auto rounded-xl bg-black text-yellow-300 border border-solid border-yellow-100 w-fit hover:bg-green-600"
          >
            <a
              href="/PianoCompensiDBM2024.pdf"
              download="PianoCompensiDBM2024.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              Piano compensi
            </a>
            <a
              href="/PianoCompensiDBM2024.pdf"
              download="PianoCompensiDBM2024.pdf"
              className={`${secondFont.className} hover:text-black`}
            >
              <TbHandClick className="mt-1 bg-green-900 text-yellow-200 rounded-full p-1 text-4xl" />
            </a>
          </div>
        </div>
        <div
          data-aos="zoom-in-up"
          className="flex flex-col items-center justify-center"
        >
          <h1
            className={`${thirdFont.className} md:text-3xl text-xl font-bold text-center my-auto text-black bg-amber-200 border-2 border-black rounded-lg p-4 m-4 mb-24 mt-24`}
          >
            Spiegazione piano compensi DBM
          </h1>{" "}
          <video
            controls
            className="w-full max-w-4xl rounded-lg shadow-lg p-4 m-4 mb-24 mt-24"
          >
            <source src="/my-video.mp4" />
          </video>
        </div>
        <div
          data-aos="zoom-in-up"
          className={`${fourthFont.className} my-42 text-center border-2 border-black rounded-4xl md:mx-auto mx-4 md:p-12 w-fit`}
        >
          <a
            href="https://dbmglobal.datexit.com/registrati/ins_sp.php?d=9774"
            target="_blank"
          >
            Referral Link - Giuseppe Ferlazzo
          </a>
          <a
            href="https://dbm.datexit.com/registrati/ins_sp.php?d=9774"
            target="_blank"
          >
            <IoMdLink className=" bg-blue-900 text-white rounded-full text-4xl mx-auto" />
          </a>
        </div>
        <div className="background">
          <span className="ball"></span>
          <span className="ball"></span>
          <span className="ball"></span>
          <span className="ball"></span>
          <span className="ball"></span>
          <span className="ball"></span>
        </div>
      </div>{" "}
    </div>
  );
};

export default DigitalBusinessMovement;
