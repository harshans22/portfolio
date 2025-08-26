import React from "react";

const ProfileImage = ({ 
  imageUrl, 
  alt = "Avatar",
  width = "w-[200px]",   // default Tailwind width (can override via prop)
  height = "h-[260px]"   // default Tailwind height (can override via prop)
}) => {
  return (
    <div
      className="
        relative flex items-center justify-center bg-gray-800
        ${width} ${height}
        rounded-[10%] overflow-hidden border-2 border-white 
        shadow-[0_8px_24px_rgba(0,0,0,0.3),0_4px_8px_rgba(0,0,0,0.2)]
      "
    >
      <img
        src={imageUrl}
        alt={alt}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
};

export default ProfileImage;
