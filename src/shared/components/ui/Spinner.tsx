import React from "react";

export interface SpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  color?: "primary" | "current" | "white";
}

export const Spinner: React.FC<SpinnerProps> = ({ size = "md", className = "", color = "primary" }) => {
  const sizeClass = {
    sm: "w-4 h-4 border-2",
    md: "w-6 h-6 border-2",
    lg: "w-10 h-10 border-3"
  }[size];

  const colorClass = {
    primary: "border-primary border-t-transparent",
    current: "border-current border-t-transparent",
    white: "border-white border-t-transparent"
  }[color];

  return (
    <div 
      className={`rounded-full animate-spin ${sizeClass} ${colorClass} ${className}`} 
      role="status"
      aria-label="Loading"
    />
  );
};
