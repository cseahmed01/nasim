import React from 'react';
import { Container, Row, Col } from 'react-bootstrap';
import './Footer.css';

function Footer() {
  const currentYear = new Date().getFullYear();

  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Projects', path: '/projects' },
    { name: 'Contact', path: '/contact' }
  ];

  const socialLinks = [
    { name: 'GitHub', icon: '🐱', url: 'https://github.com' },
    { name: 'LinkedIn', icon: '💼', url: 'https://linkedin.com' },
    { name: 'Twitter', icon: '🐦', url: 'https://twitter.com' },
    { name: 'Email', icon: '📧', url: 'mailto:cseamed01@gmail.com' }
  ];

  const technologies = [
    'PHP', 'JavaScript', 'React', 'Laravel', 
    'CodeIgniter', 'MySQL', 'Docker', 'Kubernetes'
  ];

  return (
    <footer className="footer">
      <Container>
        <Row>
          <Col lg={4} md={6} className="mb-4">
            <div className="footer-brand">
              <h3>NASIM AHAMED</h3>
              <p className="footer-tagline">Programmer | Tech Enthusiast | Client Solutions</p>
              <p className="footer-description">
                Back-end developer with expertise in PHP OOP, MySQL, server-side programming, 
                and Linux server project deployment.
              </p>
            </div>
          </Col>

          <Col lg={2} md={6} className="mb-4">
            <h5 className="footer-title">Quick Links</h5>
            <ul className="footer-links">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  <a href={link.path}>{link.name}</a>
                </li>
              ))}
            </ul>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <h5 className="footer-title">Technologies</h5>
            <div className="tech-tags">
              {technologies.map((tech, index) => (
                <span key={index} className="tech-tag">{tech}</span>
              ))}
            </div>
          </Col>

          <Col lg={3} md={6} className="mb-4">
            <h5 className="footer-title">Connect With Me</h5>
            <div className="social-links">
              {socialLinks.map((social, index) => (
                <a 
                  key={index}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="social-link"
                  aria-label={social.name}
                >
                  <span className="social-icon">{social.icon}</span>
                  <span className="social-name">{social.name}</span>
                </a>
              ))}
            </div>
          </Col>
        </Row>

        <hr className="footer-divider" />

        <Row className="align-items-center">
          <Col md={6}>
            <p className="copyright">
              © {currentYear} Nasim Ahamed. All rights reserved.
            </p>
          </Col>
          <Col md={6}>
            <div className="footer-cta">
              <p>Ready to start your next project?</p>
              <a href="/contact" className="cta-button">
                Get In Touch
              </a>
            </div>
          </Col>
        </Row>
      </Container>

      {/* Animated background elements */}
      <div className="footer-orbs">
        <div className="orb orb-1"></div>
        <div className="orb orb-2"></div>
        <div className="orb orb-3"></div>
      </div>
    </footer>
  );
}

export default Footer;