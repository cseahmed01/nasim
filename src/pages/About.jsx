import React from 'react';
import { Container, Row, Col, ProgressBar, Card, Badge } from 'react-bootstrap';
import './About.css';

function About() {
  const skills = [
    { name: 'PHP', level: 90 },
    { name: 'JavaScript', level: 85 },
    { name: 'CodeIgniter', level: 80 },
    { name: 'Laravel', level: 75 },
    { name: 'React', level: 70 },
    { name: 'MySQL', level: 85 },
    { name: 'Bootstrap', level: 80 },
    { name: 'Git', level: 75 },
    { name: 'Docker', level: 65 },
    { name: 'Kubernetes', level: 60 },
  ];

  const experiences = [
    {
      company: "Computing & Information Service Ltd",
      position: "Programmer",
      duration: "04/2024 - Present",
      location: "Uttara, BD",
      details: [
        "Develop clean, efficient, and well-documented code for applications or systems",
        "Test and debug code to ensure functionality and performance meet requirements",
        "Collaborate with stakeholders to understand project requirements",
        "Evaluate the feasibility of project ideas and suggest improvements"
      ]
    },
    {
      company: "Biz Bangla Media Limited",
      position: "Software Engineer",
      duration: "03/2021 - 04/2024",
      location: "Kawran Bazar, BD",
      details: [
        "Regularly update and maintain website for functionality and security",
        "Debug and resolve website issues, optimizing performance and user experience",
        "Configure and manage Apache servers, implementing optimization techniques",
        "Develop and maintain mobile apps using React Native"
      ]
    },
    {
      company: "ICE Technologies Limited",
      position: "Software Engineer",
      duration: "05/2019 - 12/2020",
      location: "Uttara, BD",
      details: [
        "Develop and maintain organization standard, reusable code with proper comments",
        "Contribute in complete development life-cycle from requirement analysis to implementation",
        "Maintain necessary documentation in accordance with QMS standard",
        "Deliver product by component confirming integrity and usability of the deliverables"
      ]
    },
    {
      company: "Digicon Technologies Limited",
      position: "Programmer",
      duration: "12/2017 - 05/2019",
      location: "Mirpur, BD",
      details: [
        "Develop and maintain reusable, commented code following organizational standards",
        "Ensure documentation aligns with organization's QMS standards",
        "Analyze requirements, design, develop, and document according to SDLC",
        "Deliver products with integrity and usability, following management directives"
      ]
    }
  ];

  const education = [
    {
      institution: "United International University",
      degree: "Bachelor of Science in Computer Science & Engineering",
      duration: "01/2012 - 08/2016",
      location: "DHAKA, BD"
    }
  ];

  const trainings = [
    {
      name: "CCNA",
      description: "Master CCNA: Networking, routing, switching, troubleshooting, configuration, optimization."
    },
    {
      name: "DevOps Capsule",
      description: "Learn Linux, Docker, Kubernetes: Basics to advanced. Manage containers, deploy applications, automate workflows."
    },
    {
      name: "MERN STACK",
      description: "Master MERN Stack: MongoDB, Express, React, Node.js. Build, deploy, manage full-stack applications."
    }
  ];

  return (
    <div className="about-page">
      <div className="about-hero">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="about-title">About <span className="ai-text">Me</span></h1>
              <p className="about-subtitle">Back-end developer with expertise in PHP OOP, MySQL, server-side programming, and Linux server project deployment</p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="about-container">
        <Row>
          <Col lg={12} className="mx-auto">
            <Card className="profile-card">
              <Card.Body>
                <Row>
                  <Col md={4} className="text-center">
                    <div className="profile-image">
                      <div className="image-placeholder">
                        <span>NA</span>
                      </div>
                      <h3 className="profile-name">NASIM AHAMED</h3>
                      <p className="profile-title">Programmer | Tech Enthusiast | Client Solutions</p>
                    </div>
                  </Col>
                  <Col md={8}>
                    <div className="contact-info">
                      <h5>Contact Information</h5>
                      <p><i className="contact-icon">📞</i> +88 01795825188</p>
                      <p><i className="contact-icon">📧</i> cseamed01@gmail.com</p>
                      <p><i className="contact-icon">🌐</i> https://nasimahamed.com</p>
                      <p><i className="contact-icon">📍</i> Dhaka, BD</p>
                    </div>
                  </Col>
                </Row>
              </Card.Body>
            </Card>

            <Card className="summary-card">
              <Card.Body>
                <h4 className="section-title">Summary</h4>
                <p className="summary-text">
                  Back-end developer with expertise in PHP OOP, MySQL, server-side programming, and Linux server project deployment. 
                  Strong background in project management and customer relations, with proven experience managing deployments and 
                  ensuring seamless integration of applications in server environments. Perceived as versatile, unconventional, 
                  and committed, I am looking for new and interesting programming challenges where I can leverage my technical 
                  expertise and collaborative skills to deliver impactful solutions.
                </p>
              </Card.Body>
            </Card>

            <Card className="skills-card">
              <Card.Body>
                <h4 className="section-title">Technical Skills</h4>
                <Row>
                  {skills.map((skill, index) => (
                    <Col md={6} key={index} className="skill-item">
                      <div className="skill-header">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-percentage">{skill.level}%</span>
                      </div>
                      <ProgressBar 
                        now={skill.level} 
                        className="skill-progress"
                        variant="success"
                      />
                    </Col>
                  ))}
                </Row>
              </Card.Body>
            </Card>

            <Card className="experience-card">
              <Card.Body>
                <h4 className="section-title">Work Experience</h4>
                <div className="timeline">
                  {experiences.map((exp, index) => (
                    <div key={index} className="timeline-item">
                      <div className="timeline-marker"></div>
                      <div className="timeline-content">
                        <h5>{exp.position}</h5>
                        <div className="company-details">
                          <span className="company-name">{exp.company}</span>
                          <span className="duration">{exp.duration}</span>
                          <span className="location">{exp.location}</span>
                        </div>
                        <ul className="responsibilities">
                          {exp.details.map((detail, i) => (
                            <li key={i}>{detail}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ))}
                </div>
              </Card.Body>
            </Card>

            <Row>
              <Col md={6}>
                <Card className="education-card">
                  <Card.Body>
                    <h4 className="section-title">Education</h4>
                    {education.map((edu, index) => (
                      <div key={index} className="education-item">
                        <h5>{edu.degree}</h5>
                        <p className="institution">{edu.institution}</p>
                        <p className="edu-duration">{edu.duration}</p>
                        <p className="edu-location">{edu.location}</p>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              </Col>
              <Col md={6}>
                <Card className="training-card">
                  <Card.Body>
                    <h4 className="section-title">Training & Certifications</h4>
                    {trainings.map((training, index) => (
                      <div key={index} className="training-item">
                        <h5>{training.name}</h5>
                        <p>{training.description}</p>
                      </div>
                    ))}
                  </Card.Body>
                </Card>
              </Col>
            </Row>

            <Card className="references-card">
              <Card.Body>
                <h4 className="section-title">References</h4>
                <div className="reference-item">
                  <h5>Mohammad Mamun Elahi</h5>
                  <p className="reference-designation">Assistant Professor</p>
                  <p className="reference-institution">United International University</p>
                  <p className="reference-address">United City, Madani Avenue, Badda, Dhaka, Dhaka 1212, Bangladesh</p>
                  <p className="reference-contact">Contact: 01914 001570 | Email: mmelahi@cse.uiu.ac.bd</p>
                  <p className="reference-relation">Relation: Academic</p>
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default About;