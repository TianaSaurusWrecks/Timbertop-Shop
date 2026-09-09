// navbar - stateless functional component
import { Link } from 'react-router-dom';
import styled from 'styled-components';
import logo from '../assets/logosquaresmall.png'
import {
    Nav, Brand, Logo, ClubName, NavLinks, NavItems } from '../styles/Navbar.styles';


// main navigation container
const Navbar = () => {
    return (
        <nav>
            <div>
                <Link to="/">Timbertop United</Link>
            </div>
            <div>
                <Link to="/">Home</Link>
                <Link to="/products">Shop</Link>
                <Link to="/about">About</Link>
                <Link to="/contact">Contact</Link>
            </div>
        </nav>
    );
};

export default Navbar;