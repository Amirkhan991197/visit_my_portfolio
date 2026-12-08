import React from "react";
import { Container, Nav } from "react-bootstrap";

function Footer({ darkMode }) {
  return (
    <footer
      className="text-center py-4 mt-5"
      style={{
        backgroundColor: darkMode ? "#0b1120" : "#0f172a",
        color: "#f8fafc",
        borderTop: "1px solid var(--border-subtle)",
      }}
    >
      <Container>
        <Nav className="justify-content-center flex-wrap gap-2 mb-3">
          {["home", "about", "skills", "projects", "certifications", "contact"].map(
            (section, index) => (
              <Nav.Link
                key={index}
                href={`#${section}`}
                className="px-2 footer-link text-light"
              >
                {section.charAt(0).toUpperCase() + section.slice(1)}
              </Nav.Link>
            )
          )}
        </Nav>

        <p className="mb-0 small text-light opacity-75">
          © {new Date().getFullYear()} <strong>Amir Khan</strong>. All rights reserved.
        </p>
      </Container>

      <style>{`
        .footer-link {
          transition: color 0.3s ease;
        }
        .footer-link:hover {
          color: var(--accent) !important;
          text-decoration: underline;
        }
      `}</style>
    </footer>
  );
}

export default Footer;
