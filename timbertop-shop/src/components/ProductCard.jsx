// ProductCard.jsx
// reusable stateless functional component used to display products
// Product information is recieved through props

import {
    ProductCardContainer,
    ProductImage,
    ProductInfo,
    ProductName,
    ProductPrice
} from '../styles/Home.styles';

const ProductCard = ( { image, name, price } ) => {
    return (
        <ProductCardContainer>
            <ProductImage 
            src={image} 
            alt={name}
           
            />
            <ProductInfo>
                <ProductName>{name}</ProductName>
                <ProductPrice>${price.toFixed(2)}</ProductPrice>
            </ProductInfo>
        </ProductCardContainer>
    );
};

export default ProductCard;
       
