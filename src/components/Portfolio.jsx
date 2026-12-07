import { useState } from 'react';
import { Link } from 'react-router-dom';
import { portfolioItems } from '../data/portfolioData';

const categories = ['All', 'Web application', 'Web site'];

export default function Portfolio() {
  const [activeFilter, setActiveFilter] = useState('All');

  const filteredItems =
    activeFilter === 'All'
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeFilter);

  const getCount = (category) =>
    category === 'All'
      ? portfolioItems.length
      : portfolioItems.filter((item) => item.category === category).length;

  return (
    <section id="portfolio" className="portfolio section light-background">
      <div className="container section-title" data-aos="fade-up">
        <h2>Portfolio</h2>
        <p>
          Welcome to my UI/UX portfolio, where innovation meets user-centric design. With a passion
          for creating seamless and intuitive digital experiences, I specialize in crafting
          interfaces that not only captivate but also elevate user engagement. From wireframes to
          prototypes, my work is driven by a deep understanding of user behavior and a commitment to
          delivering designs that are both functional and visually compelling.
        </p>
      </div>

      <div className="container">
        <div className="modern-portfolio-filters" data-aos="fade-up" data-aos-delay="100">
          {categories.map((category) => (
            <button
              type="button"
              key={category}
              className={`modern-filter-pill${activeFilter === category ? ' active' : ''}`}
              onClick={() => setActiveFilter(category)}
            >
              <span>{category}</span>
              <span className="filter-count">{getCount(category)}</span>
            </button>
          ))}
        </div>

        <div className="row g-4" data-aos="fade-up" data-aos-delay="200">
          {filteredItems.map((item) => (
            <div className="col-lg-6 col-md-6" key={item.id}>
              <article className="modern-portfolio-card h-100">
                <Link to={`/portfolio/${item.id}`} className="modern-portfolio-thumb">
                  <img src={item.thumbnail} alt={item.title} loading="lazy" />
                  <span className="modern-portfolio-category">{item.category}</span>
                  <span className="modern-portfolio-overlay">
                    <span>
                      <i className="bi bi-eye" /> View Case Study
                    </span>
                  </span>
                </Link>

                <div className="modern-portfolio-body">
                  <div className="modern-portfolio-meta">
                    <span>
                      <i className="bi bi-building" /> {item.client}
                    </span>
                    <span>
                      <i className="bi bi-calendar3" /> {item.date}
                    </span>
                  </div>

                  <h3 className="modern-portfolio-title">
                    <Link to={`/portfolio/${item.id}`}>{item.title}</Link>
                  </h3>

                  <p className="modern-portfolio-summary">{item.summary}</p>

                  {item.stack && item.stack.length > 0 && (
                    <div className="modern-portfolio-tags">
                      {item.stack.slice(0, 4).map((tech) => (
                        <span key={tech.label} className="modern-tech-tag">
                          {tech.label}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="modern-portfolio-footer">
                    <Link to={`/portfolio/${item.id}`} className="modern-case-link">
                      Case Study <i className="bi bi-arrow-right" />
                    </Link>

                    {item.projectUrl && (
                      <a
                        href={item.projectUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="modern-live-link"
                      >
                        Live Site <i className="bi bi-box-arrow-up-right" />
                      </a>
                    )}
                  </div>
                </div>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
