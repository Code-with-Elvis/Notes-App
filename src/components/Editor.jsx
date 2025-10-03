import Quill from "quill";
import "quill/dist/quill.core.css";
import "quill/dist/quill.bubble.css";
import { useEffect, useRef } from "react";
import { IoImageOutline } from "react-icons/io5";

const Editor = ({ setEditorContent, initialContent = "" }) => {
  const editorRef = useRef(null);
  const quillInstance = useRef(null);

  useEffect(() => {
    if (!editorRef.current || quillInstance.current) return;

    const toolbarOptions = [
      [{ header: [2, 3, false] }],
      ["bold", "italic", "underline", "strike", "code"],
      [{ color: [] }, { background: [] }],
      [{ script: "sub" }, { script: "super" }],
      [
        { list: "ordered" },
        { list: "bullet" },
        { indent: "-1" },
        { indent: "+1" },
      ],
      ["blockquote"],
      ["link", "formula", "image", "video"],
      [{ align: [] }],
      ["clean"],
    ];

    quillInstance.current = new Quill(editorRef.current, {
      theme: "bubble",
      placeholder: "Write something amazing...",
      modules: { toolbar: toolbarOptions },
    });

    // Set initial content if provided
    if (initialContent) {
      quillInstance.current.root.innerHTML = initialContent;
      // Trigger the text-change event to update parent state
      setEditorContent(initialContent);
    }

    return () => {
      quillInstance.current = null;
    };
  }, [initialContent, setEditorContent]);

  useEffect(() => {
    if (quillInstance.current) {
      quillInstance.current.on("text-change", () => {
        const content = quillInstance.current.root.innerHTML.trim();
        setEditorContent(content); // Pass content to parent
      });
    }
  }, [setEditorContent]);

  const insertImage = () => {
    const imageUrl = prompt("Enter the image URL:");
    if (imageUrl && quillInstance.current) {
      const range = quillInstance.current.getSelection();
      if (range) {
        quillInstance.current.insertEmbed(range.index, "image", imageUrl);
      }
    }
  };
  return (
    <div className="bg-white shadow-sm relative p-4 pb-10 ">
      <button
        type="button"
        onClick={insertImage}
        aria-label="Insert Image"
        title="Insert Image"
        className=" absolute bottom-2 right-2 transition-colors"
      >
        <IoImageOutline className="w-6 h-6" />
      </button>
      <div ref={editorRef} className="editor"></div>
    </div>
  );
};
export default Editor;
