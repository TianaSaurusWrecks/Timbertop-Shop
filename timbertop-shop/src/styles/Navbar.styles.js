// Navbar.styles.js - styled-components for the Navbar component

import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const Nav = styled.nav`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.6rem 2rem;
    background-color: #d8e4f6;


    @media (max-width: 768px) {
        position: relative;
        padding: 0.6rem 1rem;
    }
`;

export const Brand = styled(NavLink)`
    display: flex;
    align-items: center;
    text-decoration: none;
    color: #8b0000;
`;

export const Logo = styled.img`
    width: 100px;
    height: 100px;
    object-fit: cover;
    margin-right: 3rem;
    border: solid white 6px;
`;

export const ClubName = styled.span`
    font-family: Georgia, serif;
    font-size: 2rem;

    @media (max-width: 1380px) {
        line-height: 1.2;
    }

    /* Mobile phones */
    @media (max-width: 580px) {
    font-size: 1.5rem;
    margin-right: 5px;
    line-height: 1.2;
}

`;

export const NavLinks = styled.div`
    display: flex;
     align-items: center;
    gap: 1.5rem;

    @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
    flex-direction: column;
    align-items: stretch;
    gap: 0;
    position: absolute;
    top: 100%;
    right: 0;
    width: 220px;
    padding: 0.5rem 0;
    background-color: #d8e4f6;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    }

`;



export const NavItems = styled(NavLink)`
    text-decoration: none;
    color: #335566;
    font-family: georgia, serif;
    font-size: 1.2rem;

    &:hover {
    color: #8b0000;
    }

    &.active {
    color: #8b0000;
    text-decoration: underline;
    text-underline-offset: 10px;
    }

    @media (max-width: 768px) {
    display: block;
    padding: 0.7rem 1rem;
    font-size: 1rem;
    text-decoration: none;

    &.active {
        text-decoration: none;
        border-left: 3px solid #8b0000;
        }
    }
`;

// Container for shop link and dropdown
export const ShopDropdown = styled.div.attrs({
    'data-shop-dropdown': ''
})`
    position: relative;

    /* Desktop: show dropdown on hover */
    @media (min-width: 769px) {
        &:hover > div,
        &:focus-within > div {
            display: flex;
        }
    }

    /* Mobile */
    @media (max-width: 768px) {
        width: 100%;
    }
`;




// dropdown menu
export const DropdownMenu = styled.div`
    display: none;
    flex-direction: column;
    align-items: stretch;
    position: absolute;
    top: 100%;
    left: -35px;
    width: 180px;
    padding: 0;
    box-sizing: border-box;
    background-color: #d8e4f6;
    margin-top: 1px;
    border-radius: 40px;
    box-shadow: 0 4px 10px rgba(0, 0, 0, 0.15);
    z-index: 1000;
    overflow: hidden;

    @media (max-width: 768px) {
    display: ${({ $isOpen }) => ($isOpen ? 'flex' : 'none')};
    position: static;
    width: 100%;
    box-shadow: none;
    border-top: none;
    border-radius: 0;
    }
    
`;

// individual dropdown links
export const DropdownItem = styled(NavLink)`
    display: block;
    width: auto;
    margin: 0;
    padding: 0.8rem 0;
    box-sizing: border-box;
    color: #335566;
    font-family: Georgia, serif;
    font-size: 1rem;
    text-decoration: none;
    text-align: center;


    &:hover {
        
        background-color:#b5cef3;
        color: #8b0000;
        border-radius: 5px;
    }
    
    
    &.active {
    background-color:#b5cef3;
    color: #8b0000;
    border-radius: 5px;
    }

    @media (max-width: 768px) {
    padding: 0.5rem 1rem;
    font-size: 0.95rem;
    text-align: left;
}
`;



// Hamburger menu button
export const MenuToggle = styled.button`
    display: none;
    background: none;
    border: none;
    color: #335566;
    font-size: 2rem;
    cursor: pointer;

    @media (max-width: 768px) {
        display: block;
    }
`;
