import React from 'react'
import "./Breadcrums.css"

export default function Breadcrums(props) {
    const { product } = props
    return (
        <div className='breadcrum'>
            HOME <img src={require("../Assets/breadcrum_arrow.png")} alt="" />
            SHOP <img src={require("../Assets/breadcrum_arrow.png")} alt="" /> {product.category}
            <img src={require("../Assets/breadcrum_arrow.png")} alt="" /> {product.name}
        </div>
    )
}
