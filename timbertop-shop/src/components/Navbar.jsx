import { useCart } from '../context/CartContext';
import { useState } from 'react';
import logo from '../assets/logosquaresmall.png';
import { useAuth } from '../context/AuthContext';

import {
    Nav,
    Brand,
    Logo,
    ClubName,
    NavLinks,
    NavItems,
    ShopDropdown,
    DropdownMenu,
    DropdownItem,
    MenuToggle
} from '../styles/Navbar.styles';

// Main navigation container
const Navbar = () => {
    const { cart } = useCart();
    const { user, logout } = useAuth();

    const [menuOpen, setMenuOpen] = useState(false);
    const [shopOpen, setShopOpen] = useState(false);
    

    // Handle navigation link clicks
    const handleNavClick = (event) => {
        const clickedLink = event.target.closest('a');

        if (!clickedLink) return;

        // Keep the mobile menu open when the main Shop link is clicked
        if (
            clickedLink.hasAttribute('data-shop-trigger') &&
            window.innerWidth <= 768
        ) {
            return;
        }

        // Close both menus when another link is selected
        setMenuOpen(false);
        setShopOpen(false);
    };

    const handleLogout = () => {
        logout();
        setMenuOpen(false);
        setShopOpen(false);
    };

    return (
        <Nav>
            <Brand
                to="/"
                onClick={() => {
                    setMenuOpen(false);
                    setShopOpen(false);
                }}
            >
                <Logo src={logo} alt="Timbertop United Logo" />
                <ClubName>Timbertop United</ClubName>
            </Brand>

            {/* Hamburger menu button */}
            <MenuToggle
                onClick={() => {
                    setMenuOpen(!menuOpen);
                    setShopOpen(false);
                }}
                aria-label="Toggle navigation menu"
                aria-expanded={menuOpen}
            >
                ☰
            </MenuToggle>

            {/* Main navigation links */}
            <NavLinks
                $isOpen={menuOpen}
                onClick={handleNavClick}
            >
                <NavItems to="/" end>
                    Home
                </NavItems>

                {/* Shop and category dropdown */}
                <ShopDropdown>
                    <NavItems
                        to="/products"
                        data-shop-trigger
                        onClick={(event) => {
                            if (window.innerWidth <= 768) {
                                event.preventDefault();
                                setShopOpen(previous => !previous);
                            }
                        }}
                        aria-expanded={shopOpen}
                    >
                        Shop
                    </NavItems>

                    <DropdownMenu $isOpen={shopOpen}>
                        <DropdownItem to="/products" end>
                            Shop All
                        </DropdownItem>

                        <DropdownItem to="/category/shirts">
                            Shirts
                        </DropdownItem>

                        <DropdownItem to="/category/accessories">
                            Accessories
                        </DropdownItem>

                        <DropdownItem to="/category/hoodies">
                            Hoodies
                        </DropdownItem>

                        <DropdownItem to="/category/jackets">
                            Jackets
                        </DropdownItem>

                        <DropdownItem to="/category/track%20pants">
                            Track Pants
                        </DropdownItem>

                        <DropdownItem to="/category/shorts">
                            Shorts
                        </DropdownItem>
                    </DropdownMenu>
                </ShopDropdown>

                <NavItems to="/about">
                    About
                </NavItems>

                <NavItems to="/contact">
                    Contact
                </NavItems>

                <NavItems to="/cart">
                    Cart ({cart.reduce((total, item) => total + item.quantity, 0)})
                </NavItems>

                {/* Show Admin Dashboard link to admin */}
                {user?.isAdmin === true && (
                    <NavItems to="/admin">Admin</NavItems>
                )}

                {/* show login or logout depending on auth status*/}
                {user ? (
                    <NavItems
                        as="button"
                        type="button"
                        onClick={handleLogout}
                    >
                        Logout
                    </NavItems>
                ) : (
                    <>
                    <NavItems to="/register">Register</NavItems>
                    <NavItems to="/login">Login </NavItems>
                    </> 
           
                )}

            </NavLinks>
        </Nav>
    );
};

export default Navbar;
