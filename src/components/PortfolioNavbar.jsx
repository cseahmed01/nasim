// src/components/PortfolioNavbar.jsx
import React, { useState, useEffect } from 'react';
import { Container, Nav, Navbar } from 'react-bootstrap';
import { Link, useLocation } from 'react-router-dom';
import './PortfolioNavbar.css';

function PortfolioNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [expanded, setExpanded] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      const isScrolled = window.scrollY > 10;
      setScrolled(isScrolled);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const closeNavbar = () => {
    setExpanded(false);
  };

  return (
    <Navbar 
      expand="lg" 
      fixed="top" 
      expanded={expanded}
      className={`portfolio-navbar ${scrolled ? 'navbar-scrolled' : ''}`}
    >
      <Container>
        <Navbar.Brand as={Link} to="/" className="navbar-brand">
          <span className="brand-glow">Portfolio</span>
          <div className="tech-underline"></div>
        </Navbar.Brand>
        
        <Navbar.Toggle 
          aria-controls="basic-navbar-nav" 
          onClick={() => setExpanded(expanded ? false : "expanded")}
          className="navbar-toggler"
        >
          <div className="animated-hamburger">
            <span></span>
            <span></span>
            <span></span>
          </div>
        </Navbar.Toggle>
        
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="ms-auto">
            <Nav.Link 
              as={Link} 
              to="/" 
              className={location.pathname === '/' ? 'nav-link active' : 'nav-link'}
              onClick={closeNavbar}
            >
              <span className="nav-icon">⌂</span>
              Home
              <div className="nav-hover-effect"></div>
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/about" 
              className={location.pathname === '/about' ? 'nav-link active' : 'nav-link'}
              onClick={closeNavbar}
            >
              <span className="nav-icon">👤</span>
              About
              <div className="nav-hover-effect"></div>
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/projects" 
              className={location.pathname === '/projects' ? 'nav-link active' : 'nav-link'}
              onClick={closeNavbar}
            >
              <span className="nav-icon">💻</span>
              Projects
              <div className="nav-hover-effect"></div>
            </Nav.Link>
            
            <Nav.Link 
              as={Link} 
              to="/contact" 
              className={location.pathname === '/contact' ? 'nav-link active' : 'nav-link'}
              onClick={closeNavbar}
            >
              <span className="nav-icon">✉</span>
              Contact
              <div className="nav-hover-effect"></div>
            </Nav.Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default PortfolioNavbar;