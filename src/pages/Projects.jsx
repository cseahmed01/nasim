import React, { useState } from 'react';
import { Container, Row, Col, Card, Button, Modal, Tab, Tabs } from 'react-bootstrap';
import './Projects.css';

function Projects() {
  const [showModal, setShowModal] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);

  const projectList = [
    {
      id: 1,
      title: "Client Complaint Management System",
      technologies: ["Raw PHP", "jQuery", "Bootstrap"],
      description: "Developed a system to streamline and manage client complaints, ensuring efficient resolution and tracking. Included features like complaint registration, status tracking, and reporting.",
      image: "https://images.unsplash.com/photo-1552664730-d307ca884978?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      details: "This system was designed to help businesses efficiently handle customer complaints from submission to resolution. It featured automated ticket generation, priority assignment, and escalation protocols. The dashboard provided analytics on complaint resolution times and common issues."
    },
    {
      id: 2,
      title: "Vehicle Management System (CTM)",
      technologies: ["CodeIgniter3", "Bootstrap3"],
      description: "Designed and implemented a comprehensive vehicle management system to track fleet inventory, maintenance schedules, and driver assignments.",
      image: "https://images.unsplash.com/photo-1549399542-7e82138d0d71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      details: "The CTM system provided a complete solution for fleet management, including vehicle tracking, maintenance scheduling, fuel consumption monitoring, and driver performance analytics. It helped reduce operational costs by 18% through predictive maintenance alerts."
    },
    {
      id: 3,
      title: "Meeting Room Management System",
      technologies: ["PHP", "jQuery", "Bootstrap3"],
      description: "Created a system to manage and reserve meeting rooms within an organization, incorporating features like scheduling, availability checks, and notifications.",
      image: "https://images.unsplash.com/photo-1497366811353-6870744d04b2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      details: "This system streamlined the meeting room booking process with a visual calendar interface, conflict detection, and automated confirmation emails. Integration with Google Calendar allowed for seamless scheduling across platforms."
    },
    {
      id: 4,
      title: "Online News Portal (Built from Scratch)",
      technologies: ["CodeIgniter3", "JavaScript", "Bootstrap 3"],
      description: "Developed a fully functional news portal with an admin panel for content management, user authentication, and news categorization.",
      image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      details: "The news portal featured a responsive design, category-based article organization, user comments system, and social sharing capabilities. The admin panel included content management, user role permissions, and analytics dashboard."
    },
    {
      id: 5,
      title: "University Management System (UMS)",
      technologies: ["Laravel 11", "Bootstrap 5"],
      description: "Designed and implemented a comprehensive system for university administration, including modules for student registration, course management, and academic records.",
      image: "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      details: "UMS is a comprehensive platform that handles all aspects of university operations. It includes modules for student information management, course registration, grade tracking, faculty management, timetable scheduling, and financial management. The system supports role-based access for students, faculty, and administrators."
    }
  ];

  const handleShowModal = (project) => {
    setSelectedProject(project);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setSelectedProject(null);
  };

  return (
    <div className="projects-page">
      <div className="projects-hero">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="projects-title">My <span className="ai-text">Projects</span></h1>
              <p className="projects-subtitle">A collection of my work showcasing expertise in web development and problem-solving through technology</p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="projects-container">
        <Row>
          {projectList.map((project) => (
            <Col key={project.id} lg={4} md={6} className="mb-5">
              <Card className="project-card">
                <div className="card-image-container">
                  <Card.Img variant="top" src={project.image} />
                  <div className="tech-badges">
                    {project.technologies.map((tech, index) => (
                      <span key={index} className="tech-badge">{tech}</span>
                    ))}
                  </div>
                </div>
                <Card.Body>
                  <Card.Title>{project.title}</Card.Title>
                  <Card.Text>{project.description}</Card.Text>
                  <Button 
                    variant="primary" 
                    onClick={() => handleShowModal(project)}
                    className="project-btn"
                  >
                    View Details
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>

      <Modal show={showModal} onHide={handleCloseModal} size="lg" centered className="project-modal">
        {selectedProject && (
          <>
            <Modal.Header closeButton>
              <Modal.Title>{selectedProject.title}</Modal.Title>
            </Modal.Header>
            <Modal.Body>
              <Tabs defaultActiveKey="overview" id="project-details-tab">
                <Tab eventKey="overview" title="Overview">
                  <Row>
                    <Col md={6}>
                      <img src={selectedProject.image} alt={selectedProject.title} className="img-fluid rounded mb-3" />
                    </Col>
                    <Col md={6}>
                      <h5>Description</h5>
                      <p>{selectedProject.details}</p>
                    </Col>
                  </Row>
                </Tab>
                <Tab eventKey="technologies" title="Technologies">
                  <h5>Technologies Used</h5>
                  <div className="tech-list">
                    {selectedProject.technologies.map((tech, index) => (
                      <span key={index} className="tech-pill">{tech}</span>
                    ))}
                  </div>
                </Tab>
                <Tab eventKey="features" title="Features">
                  <h5>Key Features</h5>
                  <ul>
                    {selectedProject.details.split('. ').filter(feature => feature.length > 10).map((feature, index) => (
                      <li key={index}>{feature}.</li>
                    ))}
                  </ul>
                </Tab>
              </Tabs>
            </Modal.Body>
            <Modal.Footer>
              <Button variant="secondary" onClick={handleCloseModal}>
                Close
              </Button>
              <Button variant="primary">
                View Live Project
              </Button>
            </Modal.Footer>
          </>
        )}
      </Modal>
    </div>
  );
}

export default Projects;