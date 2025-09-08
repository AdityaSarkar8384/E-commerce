import React from 'react'
import './DescriptionBox.css'
const DescriptionBox = () => {
  return (
    <div className='descriptionbox'>
      <div className="descriptionbox-navigator">
        <div className="descriptionbox-nav-box">Description</div>
        <div className="descriptionbox-nav-box fade">Reviews (122)</div>
      </div>
      <div className="descriptionbox-description">
        <p>An e-commerce website is an online platform that enables the buying and selling of physical goods, services, or digital products over the internet. It functions as a virtual storefront where customers can browse products, add them to a shopping cart, complete transactions by making payments, and manage orders for delivery or access.</p>
        <p>Key components include product listings, shopping carts, secure payment gateways, and tools for order fulfillment and customer service, providing a convenient and accessible way for businesses to reach customers and for consumers to shop from anywhere, at any time.</p>
      </div>
    </div>
  )
}

export default DescriptionBox;
