import React from "react";

export default function IconBadge({
  icon: Icon,
  size = 32,
  className = "text-primary",
  bgClassName = "bg-base-200",
}) {
  return (
    <div className={`p-4 ${bgClassName} rounded-full mb-4 ${className}`}>
      <Icon size={size} />
    </div>
  );
}
