// navbar - stateless functional component
// import { Link } from 'react-router-dom';

import logo from '../assets/logosquaresmall.png'
import {
     Nav, Brand, Logo, ClubName, NavLinks, NavItems } from '../styles/Navbar.styles';






// main navigation container

const Navbar = () => {
    return (
        <Nav>
            <Brand to="/">
                <Logo src={logo} alt="Timbertop United Logo" />
                <ClubName>Timbertop United</ClubName>
            </Brand>
                
            
            <NavLinks>
                <NavItems to="/" end>Home</NavItems>
                <NavItems to="/products">Shop</NavItems>
                <NavItems to="/about">About</NavItems>
                <NavItems to="/contact">Contact</NavItems>
            </NavLinks>
        </Nav>
    );
};

export default Navbar;