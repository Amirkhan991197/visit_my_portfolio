function About() {
  return (
    <section id="about" className="container my-4 my-md-5 section-anchor" data-aos="fade-up">
      <div className="theme-surface p-3 p-sm-4 p-md-5 rounded-4">
        <h2 className="section-heading">About Me</h2>

        <div className="row align-items-center g-3 g-md-4">
          <div className="col-md-4 text-center">
            <img
              src="/portfolio.png"
              alt="Amir Khan"
              className="rounded-circle img-fluid shadow-lg border border-2 border-accent bg-white"
              style={{
                width: "clamp(140px, 36vw, 220px)",
                height: "clamp(140px, 36vw, 220px)",
                objectFit: "cover",
                objectPosition: "center top",
              }}
            />
          </div>

          <div className="col-md-8 text-start">

            <p className="lead about-lead mb-3">
              Hi! I&apos;m <b className="text-accent">Amir Khan</b>, a passionate{" "}
              <b>Web Developer &amp; App Developer</b> dedicated to building responsive,
              user-friendly, and modern digital solutions. I specialize in{" "}
              <b>React</b> and <b>Flutter</b>, with hands-on experience in{" "}
              <b>JavaScript</b>, <b>Python</b>, <b>Django</b>, and <b>REST APIs</b>{" "}
              to develop scalable websites and cross-platform mobile applications
              that deliver seamless user experiences.
            </p>


            <p className="theme-muted mb-4">
              I enjoy solving real-world problems, writing clean code, and
              constantly learning new technologies to improve my skills.
              My goal is to create web experiences that are{" "}
              <span className="text-accent fw-semibold">
                fast, user-friendly, and visually appealing
              </span>.
            </p>

            <div className="d-grid d-sm-inline-block">
              <a href="#projects" className="btn btn-outline-accent px-4 py-2 fw-semibold">
                View My Projects
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
