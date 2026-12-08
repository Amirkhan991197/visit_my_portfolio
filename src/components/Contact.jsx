import { FaLinkedin, FaGithub, FaEnvelope } from "react-icons/fa";

const contactLinks = [
  {
    label: "Email",
    value: "khanamir991197@gmail.com",
    href: "mailto:khanamir991197@gmail.com",
    icon: FaEnvelope,
    external: false,
  },
  {
    label: "LinkedIn",
    value: "linkedin.com/in/amirkhan9523",
    href: "https://www.linkedin.com/in/amirkhan9523/",
    icon: FaLinkedin,
    external: true,
  },
  {
    label: "GitHub",
    value: "github.com/Amirkhan991197",
    href: "https://github.com/Amirkhan991197",
    icon: FaGithub,
    external: true,
  },
];

function Contact() {
  return (
    <section
      id="contact"
      className="container my-4 my-md-5 section-anchor"
      data-aos="fade-up"
    >
      <div className="theme-surface p-3 p-sm-4 p-md-5 rounded-4">
        <h2 className="section-heading mb-3">Get in Touch</h2>

        <p className="text-center lead about-lead theme-muted mb-4">
          Feel free to reach out to me for{" "}
          <span className="text-accent fw-semibold">collaboration</span> or just a friendly chat!
        </p>

        <div className="row g-3">
          {contactLinks.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.label} className="col-12 col-md-4">
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="theme-card hover-card d-flex align-items-center gap-3 p-3 rounded-3 text-decoration-none h-100"
                >
                  <span
                    className="badge-accent d-inline-flex align-items-center justify-content-center rounded-3 flex-shrink-0"
                    style={{ width: "44px", height: "44px" }}
                  >
                    <Icon className="fs-5" />
                  </span>
                  <div className="min-w-0 text-start">
                    <div className="small theme-muted fw-semibold">{item.label}</div>
                    <div
                      className="text-break fw-medium small"
                      style={{ color: "var(--text-primary)" }}
                    >
                      {item.value}
                    </div>
                  </div>
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default Contact;
