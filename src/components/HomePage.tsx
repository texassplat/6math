import React from 'react';
import { Link } from 'react-router-dom';
import './HomePage.css';

const HomePage: React.FC = () => {
  return (
    <div className="home-container">
      <h1>6th Grade Math Practice</h1>
      <div className="units-menu">
        <Link to="/unit2" className="unit-card">
          <div className="unit-number">Unit 2</div>
          <div className="unit-title">Integer Operations</div>
          <div className="unit-description">
            Practice addition and subtraction with positive and negative numbers
          </div>
        </Link>

        <div className="unit-card disabled">
          <div className="unit-number">Unit 3</div>
          <div className="unit-title">Coming Soon</div>
          <div className="unit-description">
            New content will be available next week
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomePage;