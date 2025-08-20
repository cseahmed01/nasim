import React, { useState } from 'react';
import { Container, Row, Col, Form, Button, Card, Alert } from 'react-bootstrap';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [showAlert, setShowAlert] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    setTimeout(() => {
      setIsSubmitting(false);
      setShowAlert(true);
      setFormData({
        name: '',
        email: '',
        subject: '',
        message: ''
      });
      
      // Hide alert after 5 seconds
      setTimeout(() => setShowAlert(false), 5000);
    }, 1500);
  };

  const contactMethods = [
    {
      icon: '📧',
      title: 'Email',
      value: 'cseamed01@gmail.com',
      link: 'mailto:cseamed01@gmail.com'
    },
    {
      icon: '📞',
      title: 'Phone',
      value: '+88 01795825188',
      link: 'tel:+8801795825188'
    },
    {
      icon: '🌐',
      title: 'Website',
      value: 'nasimahamed.com',
      link: 'https://nasimahamed.com'
    },
    {
      icon: '📍',
      title: 'Location',
      value: 'Dhaka, Bangladesh',
      link: 'https://maps.google.com/?q=Dhaka,Bangladesh'
    }
  ];

  return (
    <div className="contact-page">
      <div className="contact-hero">
        <Container>
          <Row>
            <Col lg={8} className="mx-auto text-center">
              <h1 className="contact-title">Get In <span className="ai-text">Touch</span></h1>
              <p className="contact-subtitle">Let's discuss how I can help bring your next project to life</p>
            </Col>
          </Row>
        </Container>
      </div>

      <Container className="contact-container">
        <Row>
          <Col lg={8} className="mx-auto">
            {showAlert && (
              <Alert variant="success" className="alert-custom">
                <div className="alert-content">
                  <span className="alert-icon">✓</span>
                  <div>
                    <h5>Message Sent Successfully!</h5>
                    <p>Thank you for reaching out. I'll get back to you soon.</p>
                  </div>
                </div>
              </Alert>
            )}

            <Row>
              <Col md={5}>
                <Card className="contact-info-card">
                  <Card.Body>
                    <h4 className="section-title">Contact Information</h4>
                    <p className="contact-info-description">
                      Feel free to reach out through any of these channels. I'm always open to discussing new projects and opportunities.
                    </p>
                    
                    <div className="contact-methods">
                      {contactMethods.map((method, index) => (
                        <a 
                          key={index} 
                          href={method.link} 
                          target={method.link.startsWith('http') ? '_blank' : '_self'}
                          rel={method.link.startsWith('http') ? 'noopener noreferrer' : ''}
                          className="contact-method"
                        >
                          <div className="method-icon">{method.icon}</div>
                          <div className="method-details">
                            <h6>{method.title}</h6>
                            <p>{method.value}</p>
                          </div>
                        </a>
                      ))}
                    </div>

                    <div className="social-links">
                      <h6>Follow Me</h6>
                      <div className="social-icons">
                        <a href="#" className="social-link">📘</a>
                        <a href="#" className="social-link">🐦</a>
                        <a href="#" className="social-link">💼</a>
                        <a href="#" className="social-link">🐙</a>
                      </div>
                    </div>
                  </Card.Body>
                </Card>
              </Col>

              <Col md={7}>
                <Card className="contact-form-card">
                  <Card.Body>
                    <h4 className="section-title">Send Me a Message</h4>
                    
                    <Form onSubmit={handleSubmit}>
                      <Row>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Your Name *</Form.Label>
                            <Form.Control
                              type="text"
                              name="name"
                              value={formData.name}
                              onChange={handleChange}
                              placeholder="Enter your name"
                              required
                              className="form-control-custom"
                            />
                          </Form.Group>
                        </Col>
                        <Col md={6}>
                          <Form.Group className="mb-3">
                            <Form.Label>Email Address *</Form.Label>
                            <Form.Control
                              type="email"
                              name="email"
                              value={formData.email}
                              onChange={handleChange}
                              placeholder="Enter your email"
                              required
                              className="form-control-custom"
                            />
                          </Form.Group>
                        </Col>
                      </Row>

                      <Form.Group className="mb-3">
                        <Form.Label>Subject *</Form.Label>
                        <Form.Control
                          type="text"
                          name="subject"
                          value={formData.subject}
                          onChange={handleChange}
                          placeholder="What is this regarding?"
                          required
                          className="form-control-custom"
                        />
                      </Form.Group>

                      <Form.Group className="mb-4">
                        <Form.Label>Message *</Form.Label>
                        <Form.Control
                          as="textarea"
                          rows={5}
                          name="message"
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="Tell me about your project or inquiry..."
                          required
                          className="form-control-custom"
                        />
                      </Form.Group>

                      <Button
                        type="submit"
                        className="submit-btn"
                        disabled={isSubmitting}
                      >
                        {isSubmitting ? (
                          <>
                            <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                            Sending...
                          </>
                        ) : (
                          <>
                            Send Message <span className="send-icon">✈</span>
                          </>
                        )}
                      </Button>
                    </Form>
                  </Card.Body>
                </Card>
              </Col>
            </Row>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Contact;