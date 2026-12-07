import { services } from '../data/portfolioData';

export default function Services() {
  return (
    <section id="services" className="services section">
      <div className="container section-title" data-aos="fade-up">
        <h2>Services</h2>
        <p>
          A UI/UX (User Interface/User Experience) designer offers a range of services aimed at
          creating intuitive and engaging digital experiences for users. Here are some key services
          they typically provide:
        </p>
      </div>

      <div className="container">
        <div className="row gy-4">
          {services.map((service) => (
            <div
              className="col-lg-4 col-md-6 service-item d-flex"
              data-aos="fade-up"
              data-aos-delay={service.delay}
              key={service.title}
            >
              <div className="icon flex-shrink-0">
                <i className={service.icon} />
              </div>
              <div>
                <h4 className="title">
                  <a href="#contact" className="stretched-link">
                    {service.title}
                  </a>
                </h4>
                <p className="description">{service.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
