import React from 'react'
import "./Footer.css"
const Footer = () => {
    return (
        <div>
            <div className="footer">
                <div className="footer-logo">
                    <img src={require("../Assets/logo_big.png")} alt="" />
                    <p>SHOPPER</p>
                </div>
                <ul className="footer-links">
                    <li>Company</li>
                    <li>Products</li>
                    <li>Offices</li>
                    <li>About</li>
                    <li>Contact</li>
                </ul>
                <div className="footer-social-icon">
                    <div className="footer-icons-container">
                        <img src={require("../Assets/instagram_icon.png")} alt="" />
                    </div>
                    <div className="footer-icons-container">
                        <img src={require("../Assets/pintester_icon.png")} alt="" />

                    </div>
                    <div className="footer-icons-container">
                        <img src={require("../Assets/whatsapp_icon.png")} alt="" />

                    </div>
                </div>

            </div>
            <div className="footer-copyright">
                <hr />
                <p> &copy; 2023 -- All Right Reserved </p>
            </div>
        </div>
    )
}
export default Footer
