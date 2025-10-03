import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Editor from "../components/Editor";

const AddNotes = () => {
  const [editorContent, setEditorContent] = useState("");
  const [title, setTitle] = useState("");
  const navigate = useNavigate();

  const getNotes = () => {
    const notes = localStorage.getItem("notes");
    return notes ? JSON.parse(notes) : [];
  };

  const saveNotes = (notes) => {
    localStorage.setItem("notes", JSON.stringify(notes));
  };

  const handleSubmit = () => {
    if (!title.trim() || !editorContent.trim()) {
      alert("Please fill in both the title and content.");
      return;
    }

    const newNote = {
      id: Date.now() + Math.random().toString(36).substr(2, 9), // Generate unique ID
      title: title.trim(),
      content: editorContent.trim(),
      createdAt: Date.now()
    };

    saveNotes([...getNotes(), newNote]);
    alert("Note added successfully!");
    navigate("/"); // Navigate back to notes list
  };

  return (
    <section className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <FiArrowLeft className="w-5 h-5" />
              Back to Notes
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Add New Note</h1>
          </div>
        </div>

        {/* Title Input */}
        <div className="mb-4 bg-white p-4 shadow-sm rounded-lg">
          <textarea
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter Note Title"
            className="
              w-full
              text-2xl
              font-bold
              resize-none
              overflow-hidden
              border-l-2
              border-l-neutral-700
              focus:outline-none
              bg-transparent
              placeholder:text-neutral-400
              placeholder-shown:pt-[20px]
              pt-5
              pb-2
              pl-4
              max-h-[400px]
              leading-tight
              transition-all
            "
            onInput={(e) => {
              const target = e.currentTarget;
              target.style.height = "auto";
              const newHeight = Math.min(target.scrollHeight, 400);
              target.style.height = `${newHeight}px`;
              target.style.overflowY =
                target.scrollHeight > 400 ? "auto" : "hidden";
            }}
          ></textarea>
        </div>

        {/* Editor */}
        <div className="mb-8 rounded-lg overflow-hidden">
          <Editor setEditorContent={setEditorContent} />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Link
            to="/"
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Cancel
          </Link>
          <button
            onClick={handleSubmit}
            className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Add Note
          </button>
        </div>
      </div>
    </section>
  );
};

export default AddNotes;
