import React from "react";

interface LoadingProps {
  text?: string;
  fullScreen?: boolean;
}

export const Loading: React.FC<LoadingProps> = ({
  text = "加载中...",
  fullScreen = false
}) => {
  const containerStyles = fullScreen
    ? "fixed inset-0 flex items-center justify-center bg-white bg-opacity-80 z-50"
    : "flex flex-col items-center justify-center p-8";
  
  return (
    <div className={containerStyles}>
      <div className="loading-spinner"></div>
      <p className="text-gray-600 mt-4">{text}</p>
    </div>
  );
};