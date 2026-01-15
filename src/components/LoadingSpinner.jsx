import React from 'react';
import { Oval } from 'react-loader-spinner';

const LoadingSpinner = ({ size = 40, color = "#3b82f6" }) => {
  return (
    <div className="flex justify-center items-center p-4">
      <Oval
        height={size}
        width={size}
        color={color}
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
        ariaLabel='oval-loading'
        secondaryColor="#93c5fd"
        strokeWidth={2}
        strokeWidthSecondary={2}
      />
    </div>
  );
};

export const FullPageLoader = () => {
  return (
    <div className="fixed inset-0 bg-gray-50 bg-opacity-75 flex items-center justify-center z-50">
      <div className="text-center">
        <LoadingSpinner size={60} />
        <p className="mt-4 text-gray-600">Loading...</p>
      </div>
    </div>
  );
};

export default LoadingSpinner;