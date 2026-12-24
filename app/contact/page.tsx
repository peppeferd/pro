"use client";
import { useState, ChangeEvent, FormEvent, useEffect } from "react";
import "../../components/Contact.css";
import { FaWhatsapp } from "react-icons/fa";
import Aos from "aos";
import "aos/dist/aos.css";
interface MailForm {
  subject: string;
  message: string;
}

export default function Home() {
  useEffect(() => {
    Aos.init();
  }, []);
  const [form, setForm] = useState<MailForm>({
    subject: "",
    message: "",
  });

  const [status, setStatus] = useState<string>("");

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const sendMail = async (e: FormEvent) => {
    e.preventDefault();
    setStatus("🕛 Inviando...");
    try {
      const res = await fetch("/api/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data: { success: boolean; error?: string } = await res.json();

      if (data.success) {
        setStatus("✅ Email inviata");
        setForm({ subject: "", message: "" });
      } else {
        setStatus(`❌ ${data.error}`);
      }
    } catch {
      setStatus("❌ Errore di rete");
    }
  };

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
        <div className="bg"></div>
        <div className="bg bg2"></div>
        <div className="bg bg3"></div>
      </div>
      <main className="flex flex-col items-center justify-center max-w-420px w-full px-4 py-4 z-10 md:my-[5%] my-[20%] mx-auto relative  ">
        <h1
          data-aos="fade-down"
          className="text-6xl font-bold mb-4 border-b-2 border-blue-500 bg-amber-100 hover:bg-blue-500 w-fit mx-auto p-2 rounded-md transition-colors duration-300 "
        >
          Contattami
        </h1>
        <form
          data-aos="fade-up"
          onSubmit={sendMail}
          className="grid grid-cols-1 w-full max-w-md bg-radial-[at_50%_75%] from-sky-200 via-blue-400 to-indigo-900 to-90% p-6 rounded-lg shadow-md"
        >
          <div className="flex flex-col items-baseline mx-auto gap-4">
            <h1
              data-aos="fade-down"
              className="w-fit mx-auto text-center text-sm font-bold mb-1 border-2 border-black p-1 rounded-md bg-amber-100 hover:bg-blue-500 transition-colors duration-300"
            >
              Oggetto del messaggio
            </h1>
            <input
              name="subject"
              placeholder="Oggetto"
              value={form.subject}
              onChange={handleChange}
              required
              className="subject-input w-fit h-10 border-2 border-gray-300 rounded-md p-2 text-white placeholder:text-black"
            />
          </div>
          <br />
          <br />
          <div className="flex flex-col gap-4">
            <h1
              data-aos="fade-up"
              className="w-fit mx-auto text-center text-sm font-bold mb-1 border-2 border-black p-1 rounded-md bg-amber-100 hover:bg-blue-500 transition-colors duration-300"
            >
              Messaggio
            </h1>
            <textarea
              name="message"
              placeholder="Messaggio"
              value={form.message}
              onChange={handleChange}
              required
              className="message-textarea resize-none w-full h-40 border-2 border-gray-300 rounded-md p-2 text-white placeholder:text-black"
            />
          </div>
          <br />
          <br />

          <button
            className="cursor-pointer bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded w-fit mx-auto transition-colors duration-300 "
            type="submit"
          >
            Invia
          </button>
        </form>

        <p className="text-lg font-bold text-center text-white  p-2 rounded-md hover:bg-blue-700 transition-colors duration-300 mt-4">
          {status}
        </p>
      </main>
    </div>
  );
}
