import { profile } from '../data/portfolioData';

export default function About() {
  return (
    <section id="about" className="about section">
      <div className="container section-title" data-aos="fade-up">
        <h2>About</h2>
        {profile.aboutParagraphs.map((paragraph, idx) => (
          <p key={idx} className={idx > 0 ? 'mt-3' : undefined}>
            {paragraph}
          </p>
        ))}
      </div>

      <div className="container" data-aos="fade-up" data-aos-delay="100">
        <div className="row gy-4 justify-content-center">
          <div className="col-lg-4">
            <img
              src={profile.aboutImg}
              className="img-fluid"
              alt={profile.name}
              style={{ height: '270px', width: '100%', objectFit: 'cover', borderRadius: '20px' }}
            />
          </div>
          <div className="col-lg-8 content">
            <h2>{profile.roleTitle}</h2>
            <p className="fst-italic py-3">{profile.tagline}</p>
            <div className="row">
              <div className="col-lg-6">
                <ul>
                  {profile.personalDetailsLeft.map((item) => (
                    <li key={item.label}>
                      <i className="bi bi-chevron-right" /> <strong>{item.label}:</strong>{' '}
                      <span>{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="col-lg-6">
                <ul>
                  {profile.personalDetailsRight.map((item) => (
                    <li key={item.label}>
                      <i className="bi bi-chevron-right" /> <strong>{item.label}:</strong>{' '}
                      <span>{item.value}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
