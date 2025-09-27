import Button from 'react-bootstrap/Button';
import Container from 'react-bootstrap/Container';
import Form from 'react-bootstrap/Form';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import { Link, BrowserRouter, Routes, Route } from "react-router-dom";
import Contact from './contact';
import About from './about';
import React from 'react';

function NavScrollExample() {
  return (
    <Navbar expand="lg" className="bg-body-tertiary">
      <Container fluid>
        <Navbar.Brand href="#">portfolio</Navbar.Brand>
        <Navbar.Toggle aria-controls="navbarScroll" />
        <Navbar.Collapse id="navbarScroll">

          <BrowserRouter>
            <Nav
              className="me-auto my-2 my-lg-0"
              style={{ maxHeight: '100px' }}
              navbarScroll
            >
              <Nav.Link  as={Link} to="/">Home</Nav.Link>
              <Nav.Link as={Link} to="/about">About</Nav.Link>

              <NavDropdown title="Link" id="navbarScrollingDropdown">
                <NavDropdown.Item href="#action3">Linkedin</NavDropdown.Item>
                <NavDropdown.Item href="#action4">
                  github
                </NavDropdown.Item>
                <NavDropdown.Divider />
                <NavDropdown.Item href="#action5">
                  vercel
                </NavDropdown.Item>
              </NavDropdown>
             <Nav.Link as={Link} to="/contact">Contact</Nav.Link>
            </Nav>
            <Routes>
              <Route path='/contact' element={<Contact/>} />    
              <Route path='/about' element={<About/>} />
              </Routes>  
          </BrowserRouter>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}

export default NavScrollExample;