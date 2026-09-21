// Products.styles.js

import styled from 'styled-components';

export const ProductsPage = styled.main`
    padding: 3rem 5%;
    background-color: #ffffff;
    min-height: 100vh;
`;


export const ProductsGrid = styled.section`
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    max-width: 1200px;
    margin: 0 auto;

    @media (max-width: 1024px) {
        grid-template-columns: repeat(3, 1fr);
    }

    @media (max-width: 768px) {
        grid-template-columns: repeat(2, 1fr);
    }

    @media (max-width: 480px) {
        grid-template-columns: 1fr;
    }
`;

export const ProductDetailImage = styled.img`
    width: 500px;
    height: 500px;
    object-fit: contain;
    display: block;
    margin: 0 auto;
    max-width: 100%;
`;