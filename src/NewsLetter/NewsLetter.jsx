import React from 'react'
import "./NewsLetter.css"
const NewsLetter = () => {
    return (
        <div className='newsLetter'>
            <h2>Get Exclusive Offers On Your Email</h2>
            <p>Subscribe to our newletter and stay updated</p>
            <div>
                <input type="email" placeholder='Your Email' name="" id="" />
                <button>Subscribe</button>
            </div>

        </div>
    )
}

export default NewsLetter
