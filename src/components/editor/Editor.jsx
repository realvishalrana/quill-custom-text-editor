import React, { useEffect, useLayoutEffect, useRef } from "react";

import * as QuillTableUI from "quill-table-ui";

import Quill from "quill";

Quill.register(
  {
    "modules/tableUI": QuillTableUI.default,
  },
  true
);

const fonts = Quill.import("attributors/class/font");

fonts.whitelist = ["arial", "helvetica", "sofia", "roboto", "inconsolata"];

Quill.register(fonts, true);

const Editor = ({ readOnly, defaultValue, onChange, onSelection }) => {
  const ref = useRef(null);
  const tableRef = useRef(null);
  const containerRef = useRef(null);
  const defaultValueRef = useRef(defaultValue);
  const onTextChangeRef = useRef(onChange);
  const onSelectionChangeRef = useRef(onSelection);

  useLayoutEffect(() => {
    onTextChangeRef.current = onChange;
    onSelectionChangeRef.current = onSelection;
  });

  useEffect(() => {
    ref.current?.enable(!readOnly);
  }, [ref, readOnly]);

  useEffect(() => {
    const container = containerRef.current;
    const editorContainer = container.appendChild(
      container.ownerDocument.createElement("div")
    );

    const quill = new Quill(editorContainer, {
      theme: "snow",
      modules: {
        table: true,
        tableUI: true,
        toolbar: {
          container: [
            [{ header: [false, 1, 2, 3, 4, 5, 6] }],
            ["bold", "italic", "underline", "strike", "link"],
            [
              { color: [] },
              { background: [] },
              {
                font: [
                  "sans-serif",
                  "monospace",
                  "arial",
                  "helvetica",
                  "sans serif",
                  "sofia",
                  "roboto",
                  "inconsolata",
                ],
              },
            ],
            ["image", "blockquote", "code-block", { direction: "rtl" }],
            [{ list: "bullet" }, { list: "ordered" }, { size: [] }],
            ["formula", { script: "sub" }, { script: "super" }],
            [{ indent: "-1" }, { indent: "+1" }, { align: [] }],
            ["table"],
          ],
          handlers: {
            table: () => tableRef.current.insertTable(2, 2),
          },
        },
      },
    });

    ref.current = quill;

    tableRef.current = quill.getModule("table");

    if (defaultValueRef.current) {
      quill.setContents(defaultValueRef.current);
    }

    quill.on(Quill.events.TEXT_CHANGE, (...args) => {
      onTextChangeRef.current?.(...args);
    });

    quill.on(Quill.events.SELECTION_CHANGE, (...args) => {
      onSelectionChangeRef.current?.(...args);
    });

    return () => {
      ref.current = null;
      container.innerHTML = "";
    };
  }, [ref]);

  return (
    <div className="max-w-2xl w-full">
      <div ref={containerRef}></div>
    </div>
  );
};

Editor.displayName = "Editor";

export default Editor;
