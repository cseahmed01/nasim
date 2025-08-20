import React, { useEffect, useRef } from 'react';
import { Container, Row, Col, Button } from 'react-bootstrap';
import './Home.css';

function Home() {
  const canvasRef = useRef(null);
  
  useEffect(() => {
    // Simple particle animation for AI vibe
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    
    const particles = [];
    const particleCount = 100;
    
    for (let i = 0; i < particleCount; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 2 + 1,
        speedX: (Math.random() - 0.5) * 0.5,
        speedY: (Math.random() - 0.5) * 0.5,
        color: `rgba(${100 + Math.random() * 155}, ${100 + Math.random() * 155}, ${200 + Math.random() * 55}, ${0.4 + Math.random() * 0.3})`
      });
    }
    
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = particle.color;
        ctx.fill();
        
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        if (particle.x < 0 || particle.x > canvas.width) particle.speedX *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.speedY *= -1;
      });
      
      requestAnimationFrame(animate);
    };
    
    animate();
    
    const handleResize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <div className="home-container">
      <canvas ref={canvasRef} className="particle-canvas"></canvas>
      
      <Container className="hero-section">
        <Row className="align-items-center min-vh-100">
          <Col lg={6} className="hero-content">
            <div className="greeting">Hello, I'm</div>
            <h1 className="hero-title">
              <span className="name-highlight">Your Name</span>
            </h1>
            <h2 className="hero-subtitle">
              Software <span className="ai-text">Engineer</span>
            </h2>
            <p className="hero-description">
              Crafting intelligent solutions through code. Specializing in AI-powered applications, 
              machine learning systems, and cutting-edge web technologies that shape the future.
            </p>
            <div className="hero-buttons">
              <Button variant="primary" size="lg" className="mr-3">
                View My Work
              </Button>
              <Button variant="outline-light" size="lg">
                Contact Me
              </Button>
            </div>
          </Col>
          <Col lg={6} className="hero-visual">
            <div className="ai-orbit">
              <div className="central-core"></div>
              <div className="orbit-ring ring-1"></div>
              <div className="orbit-ring ring-2"></div>
              <div className="orbit-ring ring-3"></div>
              <div className="data-node node-1"></div>
              <div className="data-node node-2"></div>
              <div className="data-node node-3"></div>
            </div>
          </Col>
        </Row>
      </Container>
      
      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll Down</span>
      </div>
    </div>
  );
}

export default Home;