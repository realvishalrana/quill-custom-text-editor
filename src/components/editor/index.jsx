import katex from "katex";
import React, { useEffect, useRef, useState } from "react";
import ReactQuill from "react-quill";
import "quill/dist/quill.snow.css";

import Quill from "quill";
import TableModule from "quill-better-table";

Quill.register({ "modules/table": TableModule }, true);

const Editor = () => {
  const quillRef = useRef(null);
  const [value, setValue] = useState();

  const modules = {
    toolbar: [
      [{ header: [false, 1, 2, 3, 4, 5, 6] }],
      ["bold", "italic", "underline", "strike", "link"],
      [{ color: [] }, { background: [] }, { font: [] }],
      ["image", "blockquote", "code-block", { direction: "rtl" }],
      [{ list: "bullet" }, { list: "ordered" }, { size: [] }],
      ["formula", { script: "sub" }, { script: "super" }],
      [{ indent: "-1" }, { indent: "+1" }, { align: [] }],
      ["table"],
    ],
    table: true,
  };

  // window.katex = katex;
  useEffect(() => {
    if (quillRef.current) {
      // new Quill(quillRef.current, {
      //   modules: modules,
      // });
      // Add the table button to the toolbar
      // const toolbar = quill.getModule("toolbar");
      // toolbar.addHandler("table", () => {
      //   quill.getModule("table").insertTable(2, 2);
      // });
    }
  }, []);

  return (
    <div className="max-w-2xl w-full">
      <ReactQuill
        ref={quillRef}
        theme="snow"
        value={value}
        modules={modules}
        className="w-full h-48"
        onChange={(e) => setValue(e)}
      />
    </div>
  );
};

export default Editor;
