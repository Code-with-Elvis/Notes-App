import { useState, useEffect } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { FiArrowLeft, FiEdit, FiTrash2 } from "react-icons/fi";

const Note = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [note, setNote] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadNote();
  }, [id]);

  const loadNote = () => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      const notes = JSON.parse(savedNotes);
      const foundNote = notes.find(n => n.id === id);
      setNote(foundNote);
    }
    setLoading(false);
  };

  const deleteNote = () => {
    if (window.confirm("Are you sure you want to delete this note?")) {
      const savedNotes = localStorage.getItem("notes");
      if (savedNotes) {
        const notes = JSON.parse(savedNotes);
        const updatedNotes = notes.filter(n => n.id !== id);
        localStorage.setItem("notes", JSON.stringify(updatedNotes));
        navigate("/");
      }
    }
  };

  const formatDate = (timestamp) => {
    return new Date(parseInt(timestamp)).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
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
            <p className="text-gray-500 mb-6">The note you're looking for doesn't exist or may have been deleted.</p>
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
        {/* Header with Navigation */}
        <div className="flex justify-between items-center mb-8">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 transition-colors"
          >
            <FiArrowLeft className="w-5 h-5" />
            Back to Notes
          </Link>
          
          <div className="flex gap-3">
            <Link
              to={`/edit-notes/${id}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
            >
              <FiEdit className="w-5 h-5" />
              Edit
            </Link>
            <button
              onClick={deleteNote}
              className="inline-flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <FiTrash2 className="w-5 h-5" />
              Delete
            </button>
          </div>
        </div>

        {/* Note Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          {/* Note Title */}
          <div className="border-b border-gray-200 p-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              {note.title}
            </h1>
            <p className="text-sm text-gray-500">
              Created on {formatDate(note.id)}
            </p>
          </div>
          
          {/* Note Content */}
          <div className="p-6">
            <div 
              className="ql-editor"
              style={{ paddingLeft: 0 }}
              dangerouslySetInnerHTML={{ __html: note.content }}
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Note;
