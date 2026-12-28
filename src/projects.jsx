import { useState } from "react";

function Projects() {
  // Static projects data
  const [projects] = useState([
    {
      id: 1,
      title: "ILM Library website",
      description: "A responsive library website designed to provide easy access to library information and resources through a clean and user-friendly interface.",
      image: "/ilm.jpg",
      link: "https://visitilmlibrary.netlify.app/"
    },
    {
      id: 2,
      title: "ALNIKAH – Matrimonial App",
      description: "A Flutter-based matrimonial application designed to help users discover compatible life partners through a modern and user-friendly interface.",
      image: "/al-nikah.jpg",
      link: "https://play.google.com/store/apps/details?id=com.alnikah.marriage&pcampaignid=web_share",
      linkLabel: "View on Play Store"
    },
    {
      id: 3,
      title: "InnoVate Connecta",
      description: "A mobile application empowering students and organisations to connect, collaborate, and scale through a clean and intuitive interface.",
      image: "/innovate-connecta.jpg",
      link: "#"
    },
  ]);

  return (
    <section
      id="projects"
      className="container my-4 my-md-5 section-anchor"
      data-aos="fade-up"
    >
      <h2 className="section-heading">My Projects</h2>

      <div className="row g-4">
        {projects.map((project) => (
          <div key={project.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 theme-card rounded-4 overflow-hidden hover-card">
              <img
                src={project.image}
                className="card-img-top"
                alt={project.title}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column p-3 p-md-4">
                <h5 className="card-title text-accent fw-semibold">{project.title}</h5>
                <p className="card-text theme-muted flex-grow-1">{project.description}</p>

                {project.link && project.link !== "#" ? (
                  <a
                    href={project.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-accent mt-3 fw-semibold"
                  >
                    {project.linkLabel || "View Project"}
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    className="btn btn-outline-secondary mt-3 fw-semibold"
                  >
                    Demo Coming Soon
                  </button>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
