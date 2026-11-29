// Footer.jsx     Stateless Functional Component

import {
    FooterContainer,
    FooterContent,
    FooterBrand,
    FooterTitle,
    FooterDescription,
    SocialLinks,
    SocialLink,
    FooterColumns,
    FooterColumn,
    ColumnHeading,
    FooterLink
} from '../styles/Footer.styles';

import { FaInstagram, FaFacebook, FaXTwitter } from 'react-icons/fa6';   

const Footer = () => {
    return (
        <FooterContainer>
            <FooterContent>
                {/* Club Information */}
                <FooterBrand>
                    <FooterTitle>Timbertop United</FooterTitle>
                    <FooterDescription>&copy; 2026 Timbertop United. All rights reserved.</FooterDescription>
                    <SocialLinks>
                        <SocialLink href="https://www.instagram.com" target="_blank" rel="noopener noreferrer" aria-label="Instagram">
                            <FaInstagram />
                        </SocialLink>
                        <SocialLink href="https://www.facebook.com" target="_blank" rel="noopener noreferrer" aria-label="Facebook">
                            <FaFacebook />
                        </SocialLink>
                        <SocialLink href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="X">
                            <FaXTwitter />
                        </SocialLink>
                    </SocialLinks>
                </FooterBrand>

                {/* Footer Navigation Links */}
                <FooterColumns>
                    <FooterColumn>
                        <ColumnHeading>Quick Links</ColumnHeading>
                        <FooterLink to="/">Home</FooterLink>
                        <FooterLink to="/about">About Us</FooterLink>
                        <FooterLink to="/products">Merchandise</FooterLink>
                        
                    </FooterColumn>
                    <FooterColumn>
                        <ColumnHeading>FAQ</ColumnHeading>
                        <FooterLink to="/contact">Materials</FooterLink>
                        <FooterLink to="/contact">Stats</FooterLink>
                        <FooterLink to="/contact">Size Guide</FooterLink>
                        
                    </FooterColumn>
                    <FooterColumn>
                        <ColumnHeading>Support</ColumnHeading>
                        <FooterLink to="/contact">Contact Us</FooterLink>
                        <FooterLink to="/contact">Shipping</FooterLink>
                        <FooterLink to="/contact">Returns</FooterLink>
                        
                    </FooterColumn>
                    
                </FooterColumns>

            </FooterContent>
        </FooterContainer>
    );
};

export default Footer;