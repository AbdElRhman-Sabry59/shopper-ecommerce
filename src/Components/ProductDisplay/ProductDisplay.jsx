import React, { useContext } from 'react'
import "./ProductDisplay.css"
import { ShopContext } from '../../Context/ShopContext';
export default function ProductDisplay(props) {
    const { product } = props;
    const { addToCart } = useContext(ShopContext)
    return (
        <div className='productdisplay'>
            <div className="productdisplay-left">
                <div className="productdisplay-img-list">
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                    <img src={product.image} alt="" />
                </div>
                <div className="productdisplay-img">
                    <img className='productdisplay-main-img' src={product.image} alt="" />

                </div>
            </div>
            <div className="productdisplay-right">
                <h2>{product.name}</h2>
                <div className="productdisplay-right-star">
                    <img src={require("../Assets/star_icon.png")} alt="" />
                    <img src={require("../Assets/star_icon.png")} alt="" />
                    <img src={require("../Assets/star_icon.png")} alt="" />
                    <img src={require("../Assets/star_icon.png")} alt="" />
                    <img src={require("../Assets/star_dull_icon.png")} alt="" />
                    <p>(122)</p>
                </div>
                <div className="productdisplay-right-prices">
                    <div className="productdisplay-right-price-old">${product.old_price}</div>
                    <div className="productdisplay-right-price-new">${product.new_price}</div>
                </div>
                <div className="productdisplay-right-decription">
                    A lightweight, usually knitted, pullover shirt, close-fitting and
                </div>
                <div className="productdisplay-right-size">
                    <h2>
                        Select Size
                    </h2>
                    <div className="productdisplay-right-size">
                        <div>S</div>
                        <div>M</div>
                        <div>L</div>
                        <div>XL</div>
                        <div>XXL</div>
                    </div>
                    <button onClick={() => { addToCart(product.id) }}>ADD TO CART</button>
                    <p className="productdisplay-right-category">
                        <span>Category : </span> Women, T-Shirt, Crop Top
                    </p>
                    <p className="productdisplay-right-category">
                        <span>Tags : </span> Modern, Latest
                    </p>
                </div>
            </div>
        </div>
    )
}
