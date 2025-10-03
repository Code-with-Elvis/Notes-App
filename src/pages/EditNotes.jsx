import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import Editor from "../components/Editor";

const EditNotes = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [editorContent, setEditorContent] = useState("");
  const [title, setTitle] = useState("");
  const [loading, setLoading] = useState(true);
  const [note, setNote] = useState(null);

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = () => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const notes = JSON.parse(savedNotes);
      const foundNote = notes.find(n => n.id === id);
      if (foundNote) {
        setNote(foundNote);
        setTitle(foundNote.title);
        setEditorContent(foundNote.content);
      }
    }
    setLoading(false);
  };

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

    const notes = getNotes();
    const noteIndex = notes.findIndex(n => n.id === id);
    
    if (noteIndex === -1) {
      alert("Note not found!");
      return;
    }

    // Update the existing note
    notes[noteIndex] = {
      ...notes[noteIndex],
      title: title.trim(),
      content: editorContent.trim(),
      lastModified: Date.now()
    };

    saveNotes(notes);
    alert("Note updated successfully!");
    navigate(`/note/${id}`); // Navigate to the note view
  };

  const formatDate = (timestamp) => {
    return new Date(parseInt(timestamp)).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    });
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-gray-500">Loading...</div>
      </div>
    );
  }

  if (!note) {
    return (
      <div className="min-h-screen bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 py-10">
          <div className="text-center py-16">
            <div className="text-gray-400 text-6xl mb-4">📝</div>
            <h2 className="text-xl font-semibold text-gray-600 mb-2">Note not found</h2>
            <p className="text-gray-500 mb-6">The note you're trying to edit doesn't exist or may have been deleted.</p>
            <Link
              to="/"
              className="inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FiArrowLeft className="w-5 h-5" />
              Back to Notes
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-10">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <div className="flex items-center gap-4">
            <Link
              to={`/note/${id}`}
              className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
            >
              <FiArrowLeft className="w-5 h-5" />
              Back to Note
            </Link>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Edit Note</h1>
              <p className="text-sm text-gray-500">
                Created on {formatDate(note.id)}
              </p>
            </div>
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

        {/* Editor with pre-populated content */}
        <div className="mb-8">
          <Editor 
            setEditorContent={setEditorContent}
            initialContent={note.content}
          />
        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 justify-center">
          <Link
            to={`/note/${id}`}
            className="px-6 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition-colors"
          >
            Cancel
          </Link>
          <button
            onClick={handleSubmit}
            className="px-8 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
          >
            Save Changes
          </button>
        </div>
      </div>
    </section>
  );
};

export default EditNotes;