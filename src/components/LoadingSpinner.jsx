import React from 'react';
import { ThreeDots } from 'react-loader-spinner';

const LoadingSpinner = ({ size = 40, color = '#0088cc', text = 'Loading...' }) => {
  return (
    <div className="loading-spinner">
      <ThreeDots 
        height={size}
        width={size}
        radius={9}
        color={color}
        ariaLabel="loading"
      />
      {text && <p className="loading-text">{text}</p>}
    </div>
  );
};

export default LoadingSpinner;