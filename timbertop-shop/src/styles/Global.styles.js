import { createGlobalStyle } from 'styled-components';

const GlobalStyles = createGlobalStyle`
    * {
        box-sizing: border-box;
    }

    body {
        margin: 0;
        font-family: Georgia, serif;
        background-color: #f5f5f5;
    }

    a {
        text-decoration: none;
    }

`;

export default GlobalStyles;