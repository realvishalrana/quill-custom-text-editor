import React, { useEffect, useRef, useState } from "react";

const Lines = () => {
  const parentRef = useRef(null);
  const aRef = useRef(null);
  const bRef = useRef(null);
  const lineRef = useRef(null);

  const [lines, setLines] = useState(0);

  const handleClick = (event) => {
    const rect = event.target.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;
    const current = lines + 1;
    setLines(current);
    handleRandom({ x, y, id: current });
  };

  const handleRandom = ({ x, y, id }) => {
    const xy1 = {
      m_x: x,
      m_y: y,
    };

    const xy2 = {
      m_x: Math.random() < 0.5 ? 0 : 500,
      m_y: Math.floor(Math.random() * 501),
    };

    const a = document.getElementById(`map_a_${id}`);
    a.style.left = xy1.m_x - 24 + "px";
    a.style.top = xy1.m_y - 24 + "px";

    const b = document.getElementById(`map_b_${id}`);

    b.current.style.left = xy2.m_x - 24 + "px";
    b.current.style.top = xy2.m_y - 24 + "px";

    const distance = Math.hypot(xy2.m_x - xy1.m_x, xy2.m_y - xy1.m_y);

    const line = document.getElementById(`map_line_${id}`);

    line.style.width = distance + "px";
    line.style.left = xy1.m_x + "px";
    line.style.top = xy1.m_y + "px";

    const angle =
      ((Math.atan2(xy1.m_x - xy2.m_x, xy2.m_y - xy1.m_y) + Math.PI / 2.0) *
        180) /
      Math.PI;

    line.style.transform = "rotate(" + angle + "deg)";
  };

  return (
    <div
      onClick={handleClick}
      ref={parentRef}
      className="border relative h-[500px] w-[500px] flex flex-wrap gap-y-2 overflow-auto"
    >
      {Array.from({ length: 50 }, (v, i) => (
        <>
          <div
            id={`map_a_${i}`}
            className={`w-12 h-12 left-${i} bg-blue-600`}
          />
          <div id={`map_b_${i}`} className={`w-12 h-12 bg-red-600 top-${i}`} />
          <div
            id={`map_line_${i}`}
            style={{ transformOrigin: "0% 0%" }}
            className="block absolute border-t border-red-600 h-[1px] max-h-[1px]"
          ></div>
        </>
      ))}
    </div>
  );
};

export default Lines;
