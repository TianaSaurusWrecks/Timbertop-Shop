// Home.styles.js

import styled from 'styled-components';
import { Link } from 'react-router-dom';

// Featured products section
export const FeaturedProducts = styled.section`
    padding: 0.5rem 5%;
    text-align: center;
    margin-bottom: 2rem;
    // border: 1px solid #ccc;
 `;   

// Featured products heading
export const FeaturedHeading = styled.h2`
    font-size: 2rem;
    margin-bottom: 2rem;
    margin-top: 2rem;
    font-family: Georgia, serif;
    color: #8b0000;
`;

// Container for the product cards
export const ProductGrid = styled.div`
    display: grid;
    padding: 20px;
    grid-template-columns: repeat(4, 1fr);
    gap: 1.5rem;
    max-width: 100%;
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




// Individual product card
export const ProductCardContainer = styled.article`
    border: 1px solid #e0e0e0;
    border-radius: 8px;
    overflow: hidden;
    background-color: #ffffff;
    transition: transform 0.2s ease, box-shadow 0.2s ease;

    &:hover {
    transform: translateY(-4px);
    box-shadow: 0 4px 12px rgba(0, 0, 0, 0.12);
    }
    
`;

// Product Image
export const ProductImage = styled.img`
    width: 80%;
    height: 200px;
    object-fit: contain;
    display: block;
    margin: 0 auto;
`;

// Product Info
export const ProductInfo = styled.div`
    padding: 1rem;
    text-align: center;
`;

// Product Name
export const ProductName = styled.h3`
    margin: 0 0 0.5rem;
    font-family: Georgia, serif;
    font-size: 18px;
    min-height: 44px;
`;

// Product Price
export const ProductPrice = styled.p`
    margin: 0;
    font-weight: bold;
    font-size: 20px;
    color: #333;
`;

export const AddToCartButton = styled.button`
   display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.6rem 2rem;
    background-color: #375725;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    font-family: Georgia, serif;
    font-size: 1rem;
    font-weight: bold;
    margin: 10px;
    margin-bottom: 15px;
    transition: background-color 0.3s ease;
    border: none;
    appearance: none;
    
    &:hover {
        background-color: #4ca740;
        }
`;


export const ViewDetailsButton = styled(Link)`
   display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 1.8rem;
    background-color: #8b0000;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    font-family: Georgia, serif;
    font-size: 1rem;
    font-weight: bold;
    margin: 10px;
    transition: background-color 0.3s ease;
    
    
    &:hover {
        background-color: #b43333;
        }
`;


export const CartMessage = styled.p`
    color: #1f5c3a;
    font-size: 0.9rem;
    font-weight: 600;
    margin: 8px;
`;



export const ShopButton = styled(Link)`
    display: inline-flex;
    align-items: center;
    justify-content: center;
    padding: 0.5rem 1.8rem;
    background-color: #8b0000;
    color: white;
    text-decoration: none;
    border-radius: 5px;
    font-family: Georgia, serif;
    font-size: 1rem;
    font-weight: bold;
    margin: 15px;
    transition: background-color 0.3s ease;

    &:hover {
        background-color: #b43333;
        }
    `;




// Testimonials Section
export const Testimonials = styled.section`
    padding: 1rem ;
    text-align: center;
`;

// Testimonials Heading
export const TestimonialsHeading = styled.h2`
    font-size: 2rem;
    margin-bottom: 2rem;
    font-family: Georgia, serif;
    color: #8b0000;
`;

// Container for testimonials
export const TestimonialGrid = styled.div`
    display: grid;
    border: 1px solid #ccc;
    padding: 1rem;
    
    grid-template-columns: repeat(3, 1fr);
    // gap: 1.5rem;
    max-width: 70%;
    margin: 0 auto;
    @media (max-width: 1024px) {
        grid-template-columns: repeat(2, 1fr);
    }
    @media (max-width: 768px) {
        grid-template-columns: 1fr;
    }
`;

// Individual testimonial
export const TestimonialCard = styled.article`
    padding: 1rem;
    background-color: #ecf0f6;
    border-radius: 8px;
    font-style: italic;
    font-family: Georgia, serif;
    margin: 1rem;
    
`;

// Review text
export const TestimonialText = styled.p`
    font-style: italic;
    margin-bottom: 1rem;
`;

// Reviewer name
export const ReviewerName = styled.span`
    font-weight: bold;
    font-size: 0.9rem;
    
`;

