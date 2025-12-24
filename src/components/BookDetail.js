import { useContext, useState } from "react";
import { BookContext } from "../BookContext";
import { useParams, useNavigate } from "react-router-dom";

export default function BookDetail() {
    const { id } = useParams();
    const navigate = useNavigate();
    const { books, updateBook } = useContext(BookContext);

    const book = books.find((b) => b.id === id);

    const [form, setForm] = useState(
        book || { title: "", author: "", year: "" }
    );

    if (!book) {
        return (
            <div className="container">
                <div className="card" style={{ textAlign: 'center' }}>
                    <h2>❌ Book Not Found</h2>
                    <p style={{ color: '#666', marginBottom: '20px' }}>The book you're looking for doesn't exist.</p>
                    <button onClick={() => navigate("/")}>🏠 Back to List</button>
                </div>
            </div>
        );
    }

    const handleSave = () => {
        updateBook({ ...form, id });
        navigate("/");
    };

    return (
        <div className="container">
            <h2>✏️ Edit Book</h2>

            <div className="card">
                <h3>Update Book Details</h3>
                <input
                    placeholder="📖 Book Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                />
                <input
                    placeholder="✍️ Author Name"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                />
                <input
                    placeholder="📅 Publication Year"
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                />

                <button onClick={handleSave}>💾 Save Changes</button>
                <button className="secondary" onClick={() => navigate("/")}>
                    ↩️ Cancel
                </button>
            </div>
        </div>
    );
}
