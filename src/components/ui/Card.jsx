import React from "react";

export function Card({ children, className = "", ...props }) {
  return (
    <div className={`bg-white p-4 rounded-lg shadow ${className}`} {...props}>
      {children}
    </div>
  );
}

export function CardContent({ children }) {
  return <div className="p-2">{children}</div>;
}
