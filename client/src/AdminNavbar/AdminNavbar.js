import React from 'react'
import { Link , NavLink } from 'react-router-dom'
import Container from 'react-bootstrap/Container';
import Nav from 'react-bootstrap/Nav';
import Navbar from 'react-bootstrap/Navbar';
import NavDropdown from 'react-bootstrap/NavDropdown';
import Form from 'react-bootstrap/Form';
import { useNavigate } from 'react-router-dom';
import "./AdminNavbar.css"

function AdminNavbar() {
    const navigate = useNavigate();
    const handleLogout = ()=>{
        alert("clicked")
       
        localStorage.clear()
        
        
        navigate("/")
    }
    return (
        <div>
            <Navbar expand="lg" id='navbar' className="bg-danger">
                <Container fluid>
                    <Navbar.Brand href="#">Blood Bank Admin</Navbar.Brand>
                    <Navbar.Toggle aria-controls="navbarScroll" />
                    <Navbar.Collapse id="navbarScroll">
                        <Nav
                            className="me-auto my-2 my-lg-0"
                            style={{ maxHeight: '100px' }}
                            navbarScroll
                        >

                        </Nav>
                        <Form className="d-flex">
                            <Nav.Link href="/dashboard" className='home'>Home</Nav.Link>
                            <Nav.Link href="/allVolunteers" className='viewAllVolunteers'>ViewAllVolunteers</Nav.Link>
                            <Nav.Link className='btn btn-warning' onClick={handleLogout}> Logout </Nav.Link>
                        </Form>
                    </Navbar.Collapse>
                </Container>
            </Navbar>
        </div>
    )
}

export default AdminNavbar