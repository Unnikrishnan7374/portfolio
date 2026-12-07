import { useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination } from 'swiper/modules';
import { portfolioItems } from '../data/portfolioData';

export default function PortfolioDetailsPage() {
  const { id } = useParams();
  const project = portfolioItems.find((item) => item.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!project) {
    return (
      <>
        <div className="page-title dark-background">
          <div className="container d-lg-flex justify-content-between align-items-center">
            <h1 className="mb-2 mb-lg-0">Project Not Found</h1>
            <nav className="breadcrumbs">
              <ol>
                <li>
                  <Link to="/">Home</Link>
                </li>
                <li className="current">Portfolio Details</li>
              </ol>
            </nav>
          </div>
        </div>
        <section className="portfolio-details section">
          <div className="container">
            <p>The requested portfolio project could not be found.</p>
            <Link to="/#portfolio" className="btn btn-primary mt-2">
              Back to Portfolio
            </Link>
          </div>
        </section>
      </>
    );
  }

  return (
    <>
      <div className="page-title dark-background">
        <div className="container d-lg-flex justify-content-between align-items-center">
          <h1 className="mb-2 mb-lg-0">Portfolio Details</h1>
          <nav className="breadcrumbs">
            <ol>
              <li>
                <Link to="/">Home</Link>
              </li>
              <li className="current">{project.title}</li>
            </ol>
          </nav>
        </div>
      </div>

      <section id="portfolio-details" className="portfolio-details section">
        <div className="container" data-aos="fade-up" data-aos-delay="100">
          <div className="row gy-4">
            <div className="col-lg-8">
              <Swiper
                modules={[Autoplay, Pagination]}
                loop
                speed={600}
                autoplay={{ delay: 5000, disableOnInteraction: false }}
                slidesPerView="auto"
                pagination={{ clickable: true }}
                className="portfolio-details-slider"
              >
                {project.images.map((imgSrc, idx) => (
                  <SwiperSlide key={idx}>
                    <img src={imgSrc} alt={`${project.title} screenshot ${idx + 1}`} />
                  </SwiperSlide>
                ))}
              </Swiper>
            </div>

            <div className="col-lg-4">
              <div className="portfolio-info" data-aos="fade-up" data-aos-delay="200">
                <h3>Project information</h3>
                <ul>
                  <li>
                    <strong>Category</strong>: {project.category}
                  </li>
                  <li>
                    <strong>Client</strong>: {project.client}
                  </li>
                  <li>
                    <strong>Project date</strong>: {project.date}
                  </li>
                  <li>
                    <strong>Project URL</strong>:{' '}
                    <a href={project.projectUrl} target="_blank" rel="noopener noreferrer">
                      {project.projectUrl}
                    </a>
                  </li>
                </ul>
              </div>

              <div className="portfolio-description" data-aos="fade-up" data-aos-delay="300">
                <h2>{project.heading}</h2>
                <p>{project.summary}</p>

                <h2>{project.roleTitle}</h2>
                {project.roleIntro && <p>{project.roleIntro}</p>}
                <ul>
                  {project.roles.map((role, idx) => (
                    <li key={idx}>
                      {role.label ? (
                        <>
                          <strong>{role.label}</strong> — {role.text}
                        </>
                      ) : (
                        role.text
                      )}
                    </li>
                  ))}
                </ul>

                {project.stack && project.stack.length > 0 && (
                  <>
                    <h2>{project.stackTitle}</h2>
                    <ul>
                      {project.stack.map((tech, idx) => (
                        <li key={idx}>
                          <strong>{tech.label}</strong> — {tech.text}
                        </li>
                      ))}
                    </ul>
                  </>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
