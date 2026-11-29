// Navbar.styles.js - styled-components for the Navbar component

import styled from 'styled-components';
import { NavLink } from 'react-router-dom';

export const Nav = styled.nav`
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0.6rem 2rem;
    background-color: #d8e4f6;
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
`;

export const NavLinks = styled.div`
    display: flex;
    gap: 1.5rem;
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
    text-underline-offset: 4px;
    }
`;