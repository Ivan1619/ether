import { services, servicesIntro } from "../content/mainPageContent";

export default function ServicesSection() {
  const handleSelectSession = (sessionValue) => {
    window.dispatchEvent(new CustomEvent("ether:session-select", { detail: sessionValue }));
  };

  const handleTestUnfold = () => {
    window.dispatchEvent(new CustomEvent("ether:services-unfold-test"));
  };

  return (
    <section
      id="services"
      className="services reveal-section bg-[linear-gradient(180deg,#7f8e7a_0%,#768773_100%)] [background-image:radial-gradient(circle_at_16%_12%,rgba(235,224,214,0.26)_0%,rgba(235,224,214,0)_35%),linear-gradient(180deg,#7f8e7a_0%,#768773_100%)]"
    >
        <div className="mx-auto w-full max-w-[74rem]">
          <div className="max-w-[46rem]">
            <p className="mb-4 text-[0.72rem] uppercase tracking-[0.18em] text-[rgba(250,244,239,0.78)]">{servicesIntro.eyebrow}</p>
            <h2 className="font-display text-[clamp(2.2rem,4vw,3.6rem)] leading-[0.98] text-balance text-[#f8f1eb]">{servicesIntro.title}</h2>
            <p className="mt-4 max-w-[40rem] text-base leading-7 text-[rgba(247,240,234,0.84)]">{servicesIntro.body}</p>
          </div>

        <div className="services-highlights mt-8 grid grid-cols-3 gap-4 max-[900px]:grid-cols-2 max-[700px]:grid-cols-1">
          {servicesIntro.highlights.map((item) => (
            <div
              className="highlight-chip grid gap-1 rounded-[1.2rem] border border-[rgba(251,245,239,0.45)] bg-[rgba(250,244,239,0.78)] px-5 py-4 shadow-[0_18px_36px_rgba(31,38,29,0.14)] max-[700px]:px-4 max-[700px]:py-3"
              key={item.label}
            >
              <strong className="font-display text-[1.7rem] font-semibold text-[#2f302b]">{item.value}</strong>
              <span className="text-[0.78rem] uppercase tracking-[0.08em] text-[#445042]">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="service-grid mt-10 grid grid-cols-3 items-end gap-[clamp(1.4rem,3vw,2.6rem)] [perspective:1600px] max-[1050px]:grid-cols-1 max-[1050px]:items-stretch">
          {services.map((service, index) => {
            const cardPosition = index === 0 ? "left" : index === 1 ? "center" : "right";
            const isCenterCard = cardPosition === "center";

            return (
              <div
                className={`group service-card-shell relative transition duration-300 max-[1050px]:mx-auto max-[1050px]:w-full max-[1050px]:max-w-[34rem] ${isCenterCard ? "z-[3]" : "z-[1] opacity-82 max-[1050px]:opacity-100"}`}
                key={service.title}
              >
                <div className="service-card-stage relative" data-service-card={cardPosition}>
                  <div className={`pointer-events-none absolute inset-x-5 bottom-[-1.1rem] z-0 h-[88%] rounded-[1.45rem] rounded-t-[999px] blur-[1px] transition duration-300 group-hover:bottom-[-1.3rem] ${isCenterCard ? "bg-[rgba(39,55,37,0.34)]" : "bg-[rgba(53,68,51,0.18)]"}`} />
                  <div className={`pointer-events-none absolute inset-x-3 bottom-[-0.6rem] z-0 h-[92%] rounded-[1.5rem] rounded-t-[999px] border transition duration-300 group-hover:bottom-[-0.8rem] ${isCenterCard ? "border-[rgba(247,239,232,0.26)] bg-[linear-gradient(180deg,rgba(98,116,94,0.7)_0%,rgba(78,94,74,0.74)_100%)]" : "border-[rgba(247,239,232,0.12)] bg-[linear-gradient(180deg,rgba(103,119,99,0.4)_0%,rgba(84,99,80,0.48)_100%)]"}`} />
                  <div className="service-card-back absolute inset-0 z-[1]" aria-hidden="true">
                    <span className="service-card-back__emblem" />
                  </div>
                  <article
                    className={`service-card relative z-[2] min-h-[35rem] w-full overflow-hidden rounded-[1.7rem] rounded-t-[999px] border px-7 pb-7 pt-24 shadow-[inset_0_0_0_1px_rgba(47,63,47,0.08),0_28px_54px_rgba(27,34,26,0.24)] transition duration-300 group-hover:-translate-y-2 group-hover:shadow-[inset_0_0_0_1px_rgba(47,63,47,0.08),0_34px_66px_rgba(27,34,26,0.28)] max-[1050px]:min-h-0 max-[700px]:rounded-[1.5rem] max-[700px]:rounded-t-[2.5rem] max-[700px]:px-5 max-[700px]:pb-6 max-[700px]:pt-20 ${isCenterCard ? "border-[rgba(255,247,239,0.72)] bg-[linear-gradient(180deg,rgba(251,245,239,0.98)_0%,rgba(232,217,205,0.96)_100%)] group-hover:scale-[1.01]" : "border-[rgba(255,248,243,0.34)] bg-[linear-gradient(180deg,rgba(245,236,229,0.82)_0%,rgba(225,212,201,0.76)_100%)] backdrop-blur-[2px]"}`}
                  >
                    <div className="pointer-events-none absolute inset-0 rounded-[inherit] bg-[linear-gradient(145deg,rgba(255,255,255,0.42)_0%,rgba(255,255,255,0)_44%)]" />
                    <div
                      className={`absolute left-1/2 top-8 h-14 w-14 -translate-x-1/2 rounded-full ${service.iconClassName === "tarot" ? "bg-[radial-gradient(circle,#f5eee7_0%,#ded0c6_70%)]" : service.iconClassName === "combo" ? "bg-[radial-gradient(circle,#f6efe8_0%,#d8c7ba_70%)]" : "bg-[radial-gradient(circle,#f8efe7_0%,#e0d0c5_70%)]"} after:absolute after:inset-[0.7rem] after:rounded-full after:bg-[rgba(127,141,122,0.35)]`}
                      aria-hidden="true"
                    />
                    <div className="relative flex min-h-full flex-col">
                      <p className="mb-2 text-[0.7rem] uppercase tracking-[0.18em] text-[rgba(70,84,67,0.68)]">{service.tierLabel}</p>
                      <h3 className="font-display text-[2.25rem] leading-none text-[#2f302b] max-[700px]:text-[2rem]">{service.title}</h3>
                      <div className="mt-5 flex items-end gap-2">
                        <span className="font-display text-[3.25rem] leading-none text-[#243224] max-[700px]:text-[2.7rem]">{service.price}</span>
                        <span className="pb-2 text-[0.78rem] uppercase tracking-[0.16em] text-[rgba(61,74,58,0.62)] max-[700px]:pb-1">{service.priceNote}</span>
                      </div>
                      <p className="mt-3 text-[0.74rem] uppercase tracking-[0.16em] text-[rgba(45,57,43,0.62)]">{service.duration}</p>
                      <p className="mt-5 leading-7 text-[rgba(39,47,36,0.82)]">{service.description}</p>
                      <ul className="mt-6 grid gap-3">
                        {service.points.map((point) => (
                          <li className="flex items-start gap-3 text-[0.8rem] uppercase tracking-[0.11em] text-[#31402f] max-[700px]:text-[0.74rem] max-[700px]:leading-5" key={point}>
                            <span className="inline-block h-2 w-2 rounded-full bg-[rgba(111,125,109,0.9)]" />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                      <a
                        className={`mt-8 inline-flex w-full items-center justify-center rounded-full border px-5 py-3 text-[0.72rem] font-medium uppercase tracking-[0.18em] transition hover:-translate-y-0.5 ${isCenterCard ? "border-[rgba(57,71,55,0.2)] bg-[#324131] text-[#f8f1eb] shadow-[0_16px_28px_rgba(39,49,37,0.24)]" : "border-[rgba(88,104,85,0.18)] bg-[rgba(255,251,247,0.7)] text-[#2f3f2f] shadow-[0_10px_18px_rgba(44,54,42,0.08)]"}`}
                        href="#contact"
                        onClick={() => handleSelectSession(service.sessionValue)}
                      >
                        {service.ctaLabel}
                      </a>
                    </div>
                  </article>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
