import { useEffect, useState } from "react";
import { contactContent } from "../content/mainPageContent";
import { assetPath } from "../utils/assetPath";

export default function ContactSection() {
  const [selectedSession, setSelectedSession] = useState("");

  useEffect(() => {
    const handleSessionSelect = (event) => {
      setSelectedSession(event.detail ?? "");
    };

    window.addEventListener("ether:session-select", handleSessionSelect);
    return () => window.removeEventListener("ether:session-select", handleSessionSelect);
  }, []);

  return (
    <section
      id="contact"
      className="contact reveal-section z-[3]"
    >
      <div
        className="pointer-events-none absolute inset-0 z-0 bg-[linear-gradient(180deg,#efe2d9_0%,#efe3db_100%)] [background-image:radial-gradient(circle_at_50%_0%,rgba(123,140,120,0.16)_0%,rgba(123,140,120,0)_34%),linear-gradient(180deg,#efe2d9_0%,#efe3db_100%)]"
        aria-hidden="true"
      />

      <div
        className="faq-mandala pointer-events-none absolute left-[-20rem] top-[-19rem] z-[1] aspect-square w-[min(46rem,65vw)] scale-[1.7] [--faq-core-size:min(18rem,33vw)] [--faq-join-shift:8.139%] max-[900px]:left-[-12.5rem] max-[900px]:top-[-12rem] max-[900px]:w-[min(35rem,120vw)] max-[900px]:scale-[1.13] max-[900px]:opacity-65 max-[900px]:[--faq-core-size:min(14.5rem,52vw)] max-[900px]:[--faq-join-shift:8.8%] max-[700px]:left-[-10.75rem] max-[700px]:top-[-8rem] max-[700px]:w-[min(29rem,145vw)] max-[700px]:scale-[1.02] max-[700px]:opacity-45 max-[700px]:[--faq-core-size:min(11.8rem,54vw)] max-[700px]:[--faq-join-shift:9%]"
        aria-hidden="true"
      >
        <div className="faq-mandala-wrap">
          <div className="faq-mandala-shift faq-mandala-shift-top">
            <img className="faq-mandala-outer" src={assetPath("et.svg")} alt="" />
          </div>
          <div className="faq-mandala-shift faq-mandala-shift-bottom">
            <img className="faq-mandala-outer faq-mandala-outer-bottom" src={assetPath("et.svg")} alt="" />
          </div>
          <img className="faq-mandala-core" src={assetPath("ether-logo-1-test-orange.svg")} alt="" />
        </div>
      </div>

      <div
        className="contact-mandala pointer-events-none absolute right-[min(-22rem,-18vw)] top-1/2 z-[1] aspect-square w-[min(44rem,62vw)] -translate-y-1/2 scale-[1.4] [--contact-core-size:min(18rem,33vw)] max-[900px]:right-[min(-14rem,-30vw)] max-[900px]:w-[min(34rem,100vw)] max-[900px]:opacity-65 max-[700px]:right-[min(-10rem,-38vw)] max-[700px]:top-auto max-[700px]:bottom-[-5rem] max-[700px]:w-[min(28rem,120vw)] max-[700px]:translate-y-0 max-[700px]:opacity-40"
        aria-hidden="true"
      >
        <div className="contact-mandala-wrap">
          <div className="contact-mandala-shift contact-mandala-shift-top">
            <img className="contact-mandala-outer" src={assetPath("et.svg")} alt="" />
          </div>
          <div className="contact-mandala-shift contact-mandala-shift-bottom">
            <img className="contact-mandala-outer contact-mandala-outer-bottom" src={assetPath("et.svg")} alt="" />
          </div>
          <img className="contact-mandala-core" src={assetPath("ether-logo-1-test-orange.svg")} alt="" />
        </div>
      </div>

      <div className="relative z-[3] mx-auto grid w-full max-w-[74rem] grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] items-start gap-[clamp(1.5rem,4vw,3rem)] max-[900px]:grid-cols-1">
        <div className="relative isolate z-[4] pt-1 text-left">
          <div className="relative z-[1]">
            <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(42,52,39,0.72)]">{contactContent.eyebrow}</p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance">{contactContent.title}</h2>
            <p className="mt-4 max-w-[40rem] text-base leading-7 text-[rgba(38,45,35,0.82)]">{contactContent.body}</p>
            <ul className="mt-6 grid gap-3">
              {contactContent.details.map((detail) => (
                <li className="relative pl-5" key={detail}>
                  <span className="absolute left-0 top-[0.72rem] h-1.5 w-1.5 rounded-full bg-[#6f7d6d]" />
                  {detail}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <form className="relative z-[4] grid gap-4 rounded-[1.4rem] border border-[rgba(255,255,255,0.58)] bg-[linear-gradient(180deg,rgba(255,255,255,0.9)_0%,rgba(247,240,234,0.88)_100%)] p-6 shadow-[0_26px_46px_rgba(31,38,29,0.12)] backdrop-blur-md max-[700px]:p-5">
          <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
            <label className="grid gap-2 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[rgba(44,54,41,0.85)]">
              First name
              <input className="rounded-[0.8rem] border border-[rgba(110,124,107,0.24)] bg-[rgba(255,255,255,0.8)] px-4 py-3 text-[0.9rem] normal-case tracking-normal text-[#2f302b] outline-none" type="text" placeholder="Your first name" />
            </label>
            <label className="grid gap-2 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[rgba(44,54,41,0.85)]">
              Last name
              <input className="rounded-[0.8rem] border border-[rgba(110,124,107,0.24)] bg-[rgba(255,255,255,0.8)] px-4 py-3 text-[0.9rem] normal-case tracking-normal text-[#2f302b] outline-none" type="text" placeholder="Your last name" />
            </label>
          </div>
          <div className="grid grid-cols-2 gap-3 max-[700px]:grid-cols-1">
            <label className="grid gap-2 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[rgba(44,54,41,0.85)]">
              Email
              <input className="rounded-[0.8rem] border border-[rgba(110,124,107,0.24)] bg-[rgba(255,255,255,0.8)] px-4 py-3 text-[0.9rem] normal-case tracking-normal text-[#2f302b] outline-none" type="email" placeholder="name@example.com" />
            </label>
            <label className="grid gap-2 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[rgba(44,54,41,0.85)]">
              Session type
              <select
                className="min-h-12 rounded-[0.8rem] border border-[rgba(110,124,107,0.24)] bg-[rgba(255,255,255,0.8)] px-4 py-3 text-[0.9rem] normal-case tracking-normal text-[#2f302b] outline-none"
                value={selectedSession}
                onChange={(event) => setSelectedSession(event.target.value)}
              >
                <option value="" disabled>
                  Select a session
                </option>
                <option value="tarot">Tarot Reading</option>
                <option value="theta">Theta Healing</option>
                <option value="integrated">Integrated Session</option>
              </select>
            </label>
          </div>
          <label className="grid gap-2 text-[0.68rem] font-semibold tracking-[0.08em] uppercase text-[rgba(44,54,41,0.85)]">
            What support are you looking for?
            <textarea
              className="min-h-32 rounded-[0.8rem] border border-[rgba(110,124,107,0.24)] bg-[rgba(255,255,255,0.8)] px-4 py-3 text-[0.9rem] normal-case tracking-normal text-[#2f302b] outline-none"
              rows="5"
              placeholder="Share a few lines about what you would like help with."
            />
          </label>
          <div className="checkbox-row flex items-start gap-3">
            <input className="m-0 h-4 w-4 shrink-0" id="follow-up-opt-in" type="checkbox" />
            <label className="cursor-pointer text-[0.8rem] leading-6 tracking-normal normal-case text-[rgba(44,54,41,0.85)]" htmlFor="follow-up-opt-in">
              I am happy to receive follow-up information by email
            </label>
          </div>
          <button
            className="w-fit rounded-full bg-[linear-gradient(180deg,#efdfd2_0%,#dfc9b8_100%)] px-5 py-3 text-[0.68rem] uppercase tracking-[0.16em] shadow-[0_8px_18px_rgba(33,39,30,0.18)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_22px_rgba(28,34,26,0.24)] max-[700px]:w-full"
            type="submit"
          >
            Send inquiry
          </button>
        </form>
      </div>
    </section>
  );
}
