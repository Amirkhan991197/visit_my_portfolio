import { useState } from 'react';
import { Modal, Button } from 'react-bootstrap';

function Certifications() {
  const [showModal, setShowModal] = useState(false);
  const [selectedCert, setSelectedCert] = useState(null);

  const certifications = [
    {
      id: 1,
      title: "JavaScript Certificate",
      provider: "Udemy",
      image: "javascript-cert.jpg",
      link: "https://drive.google.com/file/d/1gcKdOyh2Om0p_7iWbnoq0zr6VvsOkWT9/preview"
    },
    {
      id: 2,
      title: "Django Certificate",
      provider: "NIELIT (National Institute of Electronics & Information Technology)",
      image: "django-cert.jpg",
      link: "https://drive.google.com/file/d/1QPIi43MYtUJkOqcEu-NhFp9lZF2Ahiiw/preview"
    },
    {
      id: 3,
      title: "Python Certificate",
      provider: "WScubetech",
      image: "python-cert.jpg",
      link: "https://drive.google.com/file/d/1LZqcr6podXPUD_aa9XTfQ4ph0f8KL9-i/preview"
    },
    {
      id: 4,
      title: "Internship Certificate",
      provider: "ELEVATE LABS",
      image: "intern.jpg",
      link: "https://drive.google.com/file/d/1fHoeMatfgg0EYZrTcsWroAZhnky4ThJH/preview"
    },
    {
      id: 5,
      title: "workshop Certificate",
      provider: "Meander",
      image: "workshop.jpeg",
      link: "https://drive.google.com/file/d/13h8YYGIxUFyuMVrAWvH6YfOLjR_snWmQ/preview"
    },
  ];

  const handleShow = (cert) => {
    setSelectedCert(cert);
    setShowModal(true);
  };

  const handleClose = () => {
    setShowModal(false);
    setSelectedCert(null);
  };

  return (
    <section
      id="certifications"
      className="container my-4 my-md-5 section-anchor"
      data-aos="fade-up"
    >
      <h2 className="section-heading">My Certifications</h2>

      <div className="row g-4">
        {certifications.map((cert) => (
          <div key={cert.id} className="col-12 col-md-6 col-lg-4">
            <div className="card h-100 theme-card rounded-4 overflow-hidden hover-card">
              <img
                src={`/certificates/${cert.image}`}
                className="card-img-top p-2"
                alt={cert.title}
                style={{
                  height: "220px",
                  objectFit: "contain",
                  backgroundColor: "var(--bg-input)",
                }}
              />

              <div className="card-body d-flex flex-column p-3 p-md-4">
                <h5 className="card-title text-accent fw-semibold">{cert.title}</h5>
                <p className="card-text theme-muted flex-grow-1">{cert.provider}</p>
                <button
                  onClick={() => handleShow(cert)}
                  className="btn btn-outline-accent mt-3 fw-semibold"
                >
                  View Certificate
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal */}
      {selectedCert && (
        <Modal
          show={showModal}
          onHide={handleClose}
          size="lg"
          centered
          backdrop="static"
        >
          <Modal.Header closeButton>
            <Modal.Title>{selectedCert.title}</Modal.Title>
          </Modal.Header>
          <Modal.Body className="text-center p-2 p-md-3">
            <img
              src={`/certificates/${selectedCert.image}`}
              alt={selectedCert.title}
              className="img-fluid rounded-3"
              style={{ maxHeight: "75vh", width: "100%", objectFit: "contain" }}
            />
          </Modal.Body>
          <Modal.Footer>
            <Button variant="secondary" onClick={handleClose}>
              Close
            </Button>
          </Modal.Footer>
        </Modal>
      )}
    </section>
  );
}

export default Certifications;
