import { services } from "../content/mainPageContent";

export default function ServicesSection() {
  return (
    <section id="services" className="services reveal-section">
      <div className="service-grid stagger-in">
        {services.map((service) => (
          <article className="service-arch stagger-item" key={service.title}>
            <div className={`service-icon ${service.iconClassName}`} aria-hidden="true" />
            <h3>{service.title}</h3>
          </article>
        ))}
      </div>
    </section>
  );
}
