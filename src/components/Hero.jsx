
import React, { useEffect, useRef } from "react";
import Typed from "typed.js";

function Hero() {
  const typedRef = useRef(null);

  useEffect(() => {
    const typed = new Typed(typedRef.current, {
      strings: [
        "Amir Khan",
        "Web Developer",
        "Flutter App Developer",
        "Full Stack Developer",
      ],
      typeSpeed: 50,
      backSpeed: 25,
      backDelay: 1500,
      loop: true,
    });

    return () => {
      typed.destroy();
    };
  }, []);

  return (
    <section
      id="home"
      className="hero-section d-flex flex-column justify-content-center align-items-center text-center"
      data-aos="fade-in"
    >
      <span className="badge rounded-pill badge-accent px-3 py-2 mb-3 fw-semibold">
        Welcome to my portfolio
      </span>

      <h1 className="hero-title fw-bold mb-3">
        Hi, I'm <span ref={typedRef} className="text-accent" />
      </h1>

      <p className="hero-subtitle lead mb-4 px-2">
        I build modern, responsive websites and cross-platform mobile
        applications using{" "}
        <span className="text-accent fw-semibold">React</span>,{" "}
        <span className="text-accent fw-semibold">Django</span>, and{" "}
        <span className="text-accent fw-semibold">Flutter</span>.
      </p>

      <div
        className="d-flex flex-column flex-sm-row flex-wrap justify-content-center gap-3 w-100 px-3"
        style={{ maxWidth: "460px" }}
      >
        <a
          href="#projects"
          className="btn btn-outline-accent btn-lg fw-semibold flex-fill"
        >
          View My Work
        </a>

        <a
          href="/amirresume.pdf"
          download
          className="btn btn-accent btn-lg fw-semibold flex-fill"
        >
          Download Resume
        </a>
      </div>
    </section>
  );
}

export default Hero;
