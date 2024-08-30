import dynamic from "next/dynamic";
import React, { useState } from "react";
import "quill/dist/quill.snow.css";

const Editor = dynamic(() => import("@/components/editor/Editor"), {
  ssr: false,
});

function formatDelta(delta) {
  return `<div>${JSON.stringify(delta?.ops, null, 2)}</div>`;
}

export default function Home() {
  const [range, setRange] = useState();
  const [lastChange, setLastChange] = useState();

  return (
    <main
      className={`flex min-h-screen flex-col items-center justify-center h-screen`}
    >
      {/* <TimePicker /> */}
      {/* <ScrollableBlocks /> */}
      {/* <Lines /> */}
      <Editor onSelection={setRange} onChange={(_, d) => setLastChange(d)} />
      {/* <Editor2 /> */}
    </main>
  );
}
