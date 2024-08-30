import Quill from "quill";
import { useEffect, useRef } from "react";

const Editor2 = () => {
  const editorRef = useRef(null);

  const handleTable = () => {
    console.log("editorRef.current: ", editorRef.current);
    const table = editorRef.current?.getModule?.("table");
    console.log("table: ", table);
  };

  useEffect(() => {
    // configure Quill
    editorRef.current = new Quill("#my-editor", {
      modules: {
        toolbar: "#my-toolbar",
      },
      theme: "snow",
    });
  }, []);

  const toolbar = editorRef.current?.getModule?.("toolbar");
  console.log("editorRef.current: ", editorRef.current);
  toolbar?.addHandler?.("custom", handleTable);

  return (
    <div>
      <div id="my-toolbar">
        <button className="ql-header" value="3" title="Header"></button>
        <button className="ql-bold" title="Bold"></button>
        <button className="ql-italic" title="Italic"></button>
        <button className="ql-underline" title="Underline"></button>
        <button className="ql-custom" title="Table">
          <svg
            stroke="currentColor"
            fill="none"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
            height="20px"
            width="20px"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path d="M6 4h4a1 1 0 0 1 1 1v14a1 1 0 0 1 -1 1h-4a1 1 0 0 1 -1 -1v-14a1 1 0 0 1 1 -1z"></path>
            <path d="M16 10l4 4"></path>
            <path d="M16 14l4 -4"></path>
          </svg>
        </button>
      </div>
      <div id="my-editor"></div>
    </div>
  );
};

export default Editor2;
