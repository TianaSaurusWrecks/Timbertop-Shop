// NotFound.jsx
// class-based component

import { Component } from "react";
import notFoundImage from "../assets/404.jpg";

class NotFound extends Component {
    render() {
        return (
            <main>
                <h1>404 - Page not found</h1>
                <p>Sorry, the page you are looking for does not exist.</p>

                <img
                    src={notFoundImage}
                    alt="404 page image"
                    style={{
                        display: "block",
                        maxWidth: "100%",
                        width: "600px",
                        height: "auto",
                        margin: "20px auto"
                    }}
                />
            </main>
        );
    }
}

export default NotFound;
