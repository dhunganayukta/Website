import React, { useState } from 'react';
import './DescriptionBox.css';

const DescriptionBox = () => {
  const [activeTab, setActiveTab] = useState('description');

  // Example: number of reviews
  const reviewCount = 122;

  return (
    <div className="descriptionbox">
      {/* Tabs */}
      <div className="descriptionbox-navigator">
        <button
          className={`descriptionbox-nav-box ${activeTab === 'description' ? 'active' : ''}`}
          onClick={() => setActiveTab('description')}
        >
          Description
        </button>
        <button
          className={`descriptionbox-nav-box ${activeTab === 'reviews' ? 'active' : ''}`}
          onClick={() => setActiveTab('reviews')}
        >
          Reviews ({reviewCount})
        </button>
      </div>

      {/* Content */}
      <div className="descriptionbox-content">
        {activeTab === 'description' && (
          <>
            <p>
              N-Y-N Apparel website is an online platform that facilitates people in buying and selling products or
              services over the internet. With the help of this platform, customers can conveniently browse through a
              variety of apparel collections, compare prices, and make secure purchases from the comfort of their homes.
              Similarly, sellers can showcase their products to a wide audience, manage inventory, and process orders
              efficiently.
            </p>
            <p>
              N-Y-N websites typically display products or services in an organized and visually appealing manner,
              providing detailed descriptions, prices, different sizes and images to help customers make informed
              purchasing decisions. They often include features such as search filters, category listings, and customer
              reviews to enhance the shopping experience.
            </p>
          </>
        )}

        {activeTab === 'reviews' && (
          <p>{reviewCount > 0 ? `${reviewCount} reviews available.` : 'No reviews yet. Be the first to review this product!'}</p>
        )}
      </div>
    </div>
  );
};

export default DescriptionBox;
