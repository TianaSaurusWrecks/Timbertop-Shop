// navbar - stateless functional component
// import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import logo from '../assets/logosquaresmall.png'
import {
     Nav, Brand, Logo, ClubName, NavLinks, NavItems } from '../styles/Navbar.styles';






// main navigation container

const Navbar = () => {
    const { cart } = useCart();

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
                <NavItems to="/cart">
                    Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
                </NavItems>
            </NavLinks>
        </Nav>
    );
};

export default Navbar;