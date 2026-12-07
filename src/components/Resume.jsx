import { profile, resume } from '../data/portfolioData';

export default function Resume() {
  const openPDF = () => {
    window.open(profile.resumePdfUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="resume" className="resume section">
      <div className="container section-title pb-0" data-aos="fade-up">
        <h2>Resume</h2>
      </div>

      <div className="container">
        <div className="row">
          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="100">
            <h3 className="resume-title">Summary</h3>

            <div className="resume-item pb-0">
              <h4>{resume.summary.name}</h4>
              <p className="text-start">
                <em>{resume.summary.bio}</em>
              </p>
              <ul>
                <li>{resume.summary.location}</li>
                <li>
                  <a href={`tel:${resume.summary.phone}`}>{resume.summary.phone}</a>
                </li>
                <li>
                  <a href={`mailto:${resume.summary.email}`}>{resume.summary.email}</a>
                </li>
              </ul>
            </div>

            <h3 className="resume-title">Education</h3>
            {resume.education.map((edu) => (
              <div className="resume-item" key={edu.title}>
                <h4>{edu.title}</h4>
                <h5 className="p-0">{edu.period}</h5>
                <p className="text-start">
                  <em>{edu.institution}</em>
                </p>
                <p className="fw-medium text-primary text-start">
                  <b>{edu.cgpa}</b>
                </p>
              </div>
            ))}
          </div>

          <div className="col-lg-6" data-aos="fade-up" data-aos-delay="200">
            <h3 className="resume-title">Professional Experience</h3>
            {resume.experience.map((exp) => (
              <div className="resume-item" key={exp.title}>
                <h4>{exp.title}</h4>
                <h5 className="p-0">{exp.period}</h5>
                <p className="text-start">
                  <a href={exp.companyUrl} target="_blank" rel="noopener noreferrer">
                    {exp.company}
                  </a>
                </p>
                <ul>
                  {exp.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="frame text-start m-0">
          <button type="button" className="custom-btn btn-11" onClick={openPDF}>
            Resume<div className="dot" />
          </button>
        </div>
      </div>
    </section>
  );
}
