import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

function Contact() {
  return (
    <section
      id="contact"
      className="container my-4 my-md-5 section-anchor"
      data-aos="fade-up"
    >
      <div className="theme-surface p-3 p-sm-4 p-md-5 rounded-4">
        <h2 className="section-heading">Get in Touch</h2>

        <div className="row justify-content-center">
          <div className="col-12 col-md-8 col-lg-6">
            <p className="text-center lead theme-muted mb-4">
              Feel free to reach out to me for{" "}
              <span className="text-accent fw-semibold">collaboration</span> or just a friendly chat!
            </p>

            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <a
                  href="mailto:khanamir991197@gmail.com"
                  className="theme-card hover-card d-flex align-items-center p-3 rounded-3 text-decoration-none"
                >
                  <FaEnvelope className="me-3 fs-3 text-accent flex-shrink-0" />
                  <span className="text-break fw-medium" style={{ color: "var(--text-primary)" }}>
                    khanamir991197@gmail.com
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="https://www.linkedin.com/in/amirkhan9523/"
                  className="theme-card hover-card d-flex align-items-center p-3 rounded-3 text-decoration-none"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaLinkedin className="me-3 fs-3 text-accent flex-shrink-0" />
                  <span className="text-break fw-medium" style={{ color: "var(--text-primary)" }}>
                    linkedin.com/in/amirkhan9523
                  </span>
                </a>
              </li>

              <li>
                <a
                  href="https://github.com/Amirkhan991197"
                  className="theme-card hover-card d-flex align-items-center p-3 rounded-3 text-decoration-none"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FaGithub className="me-3 fs-3 text-accent flex-shrink-0" />
                  <span className="text-break fw-medium" style={{ color: "var(--text-primary)" }}>
                    github.com/Amirkhan991197
                  </span>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Contact;
