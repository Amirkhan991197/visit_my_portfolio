import React, { useState } from "react";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";
import Scrollspy from "react-scrollspy";

function AppNavbar({ darkMode, setDarkMode }) {
  const [expanded, setExpanded] = useState(false);

  const toggleTheme = () => {
    setDarkMode(!darkMode);
  };

  const navItems = ["home", "about", "skills", "projects", "certifications", "contact"];

  const closeMenu = () => setExpanded(false);

  const handleNavClick = (e, id) => {
    e.preventDefault();
    const wasExpanded = expanded;
    setExpanded(false);

    const scrollToTarget = () => {
      const target = document.getElementById(id);
      if (!target) return;
      const navbarEl = document.querySelector(".navbar");
      const navbarHeight = navbarEl ? navbarEl.getBoundingClientRect().height : 70;
      const targetTop = target.getBoundingClientRect().top + window.scrollY;
      window.scrollTo({
        top: Math.max(0, targetTop - navbarHeight - 16),
        behavior: "smooth",
      });
    };

    if (wasExpanded) {
      setTimeout(scrollToTarget, 220);
    } else {
      scrollToTarget();
    }
  };

  return (
    <Navbar
      expand="lg"
      sticky="top"
      expanded={expanded}
      onToggle={(isExpanded) => setExpanded(isExpanded)}
      variant={darkMode ? "dark" : "light"}
      style={{
        background: darkMode
          ? "rgba(17, 24, 39, 0.94)"
          : "rgba(255, 255, 255, 0.96)",
        backdropFilter: "blur(10px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
      className="shadow-sm py-2"
    >
      <Container>
        <Navbar.Brand
          href="#home"
          onClick={(e) => handleNavClick(e, "home")}
          className="d-flex align-items-center gap-2 fw-bold"
          style={{ fontSize: "1.35rem", letterSpacing: "0.2px", color: "var(--text-primary)" }}
        >
          <span
            className="d-inline-flex align-items-center justify-content-center rounded-circle text-white fw-bold"
            style={{
              width: "34px",
              height: "34px",
              backgroundColor: "var(--accent)",
              fontSize: "1rem",
            }}
          >
            A
          </span>
          <span>Amir Khan</span>
        </Navbar.Brand>

        <Navbar.Toggle aria-controls="basic-navbar-nav" className="border-0 shadow-none" />

        <Navbar.Collapse id="basic-navbar-nav">
          <Nav as="ul" className="mx-auto my-2 my-lg-0">
            <Scrollspy
              items={navItems}
              currentClassName="active-nav"
              offset={-120}
              componentTag="div"
              className="d-flex flex-column flex-lg-row align-items-start align-items-lg-center gap-1 gap-lg-2 w-100"
            >
              {navItems.map((item) => (
                <Nav.Item as="li" key={item}>
                  <Nav.Link
                    href={`#${item}`}
                    onClick={(e) => handleNavClick(e, item)}
                    className="px-2 py-2 py-lg-1 fw-semibold nav-link-custom"
                    style={{ color: "var(--text-primary)" }}
                  >
                    {item.charAt(0).toUpperCase() + item.slice(1)}
                  </Nav.Link>
                </Nav.Item>
              ))}
            </Scrollspy>
          </Nav>

          <div className="d-flex flex-wrap align-items-center gap-2 mt-2 mt-lg-0 pb-2 pb-lg-0">
            <div className="d-flex align-items-center gap-3 me-2">
              <a
                href="https://github.com/Amirkhan991197"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="fs-5 nav-icon-link"
              >
                <FaGithub />
              </a>
              <a
                href="https://linkedin.com/in/amirkhan9523"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="fs-5 nav-icon-link"
              >
                <FaLinkedin />
              </a>
              <a
                href="mailto:khanamir991197@gmail.com"
                aria-label="Email"
                className="fs-5 nav-icon-link"
              >
                <FaEnvelope />
              </a>
            </div>

            <a href="/amirresume.pdf" download onClick={closeMenu} className="btn btn-accent btn-sm fw-semibold px-3">
              Resume
            </a>

            <Button
              variant={darkMode ? "outline-light" : "outline-dark"}
              size="sm"
              onClick={toggleTheme}
              title="Toggle Light/Dark Mode"
            >
              {darkMode ? "☀️ Light" : "🌙 Dark"}
            </Button>
          </div>
        </Navbar.Collapse>
      </Container>

      <style>{`
        .nav-link-custom {
          position: relative;
          transition: color 0.3s ease;
        }

        .nav-link-custom:hover,
        .active-nav .nav-link-custom {
          color: var(--accent) !important;
        }

        .nav-link-custom::after {
          content: '';
          position: absolute;
          left: 0;
          bottom: 0;
          width: 0%;
          height: 2px;
          background: var(--accent);
          transition: width 0.3s ease;
        }

        .nav-link-custom:hover::after,
        .active-nav .nav-link-custom::after {
          width: 100%;
        }

        .active-nav .nav-link-custom {
          font-weight: 700;
        }

        .nav-icon-link {
          color: var(--text-primary);
          transition: color 0.2s ease;
        }

        .nav-icon-link:hover {
          color: var(--accent);
        }
      `}</style>
    </Navbar>
  );
}

export default AppNavbar;
