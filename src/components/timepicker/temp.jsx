import React from "react";

const ScrollableBlocks = () => {
  return (
    <div className="flex overflow-x-auto snap-x snap-mandatory w-12 h-full">
      <div className="snap-start flex-none w-12 h-12 bg-blue-500"></div>
      <div className="snap-start flex-none w-12 h-12 bg-red-500"></div>
      <div className="snap-start flex-none w-12 h-12 bg-green-500"></div>
      <div className="snap-start flex-none w-12 h-12 bg-yellow-500"></div>
      <div className="snap-start flex-none w-12 h-12 bg-purple-500"></div>
      <div className="snap-start flex-none w-12 h-12 bg-pink-500"></div>
    </div>
  );
};

export default ScrollableBlocks;
