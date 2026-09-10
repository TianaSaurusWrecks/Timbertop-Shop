// Footer.styles.js

import styled from 'styled-components';
import { Link } from 'react-router-dom';

export const FooterContainer = styled.footer`
    border-top: 1px solid #e5e5e5;
    padding: 2rem 1.5rem;
    text-align: center;
    background-color: #d8e4f6;
    color: #555;
    margin-top: 100px;
`;

export const FooterContent = styled.div`
    max-width: 1100px;
    margin: 0 auto;
    display: flex;
    justify-content: space-between;
    gap: 4rem;
    font-family: Georgia, serif;
    

    @media (max-width: 768px) {
        flex-direction: column;
        align-items: center;
        gap: 2.5rem;
    }
`;

export const FooterBrand = styled.div`
    max-width: 360px;
`;

export const FooterTitle = styled.h2`
margin: 0 0 0.75rem;
font-family: Georgia, serif;
font-size: 1.3rem;
color: #8b0000;

`;

export const FooterDescription = styled.p`
    margin: 0;
    font-family: Georgia, serif;
    font-size: 0.9rem;
    color: #666;
    line-height: 1.5;
`;

export const SocialLinks = styled.div`
    margin-top: 2.5rem;
    gap: 1rem;
    display: flex;
    justify-content: center;
    
`;

export const SocialLink = styled.a`
    display: flex;
    align-items: center;
    justify-content: center;
    color: #777;
    font-size: 1.3rem;
    text-decoration: none;
    
    

    &:hover {
        color: #8b0000;
    }
`;

export const FooterColumns = styled.div`
    display: flex;
    gap: 4rem;
    @media (max-width: 768px) {
        flex-direction: wrap;
        gap: 2rem;
    }
`;

export const FooterColumn = styled.div`
    min-width: 100px;
`;

export const ColumnHeading = styled.h3`
    margin: 0 0 1rem;
    font-size: 0.85rem;
    font-weight: bold;
    color: #222;
    font-family: Georgia, serif;
`;

export const FooterLink = styled(Link)`
    display: block;
    margin-bottom: 0.65rem;
    color: #666;
    font-size: 0.85rem;
    text-decoration: none;
    

    &:hover {
        color: #8b0000;
    }
`;