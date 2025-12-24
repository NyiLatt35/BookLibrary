import { useContext, useState } from "react";
import { BookContext } from "../BookContext";
import { useNavigate } from "react-router-dom";

export default function BookList() {
    const { books, addBook, deleteBook } = useContext(BookContext);
    const navigate = useNavigate();

    const [form, setForm] = useState({
        title: "",
        author: "",
        year: "",
    });

    const handleSubmit = (e) => {
        e.preventDefault();

        addBook({
            id: Date.now().toString(),
            title: form.title,
            author: form.author,
            year: Number(form.year),
        });

        setForm({ title: "", author: "", year: "" });
    };

    return (
        <div className="container">
            <h1>📚 Book Library</h1>

            {/* Add Book Form */}
            <form className="card" onSubmit={handleSubmit}>
                <h3>✨ Add New Book</h3>
                <input
                    placeholder="📖 Book Title"
                    value={form.title}
                    onChange={(e) => setForm({ ...form, title: e.target.value })}
                    required
                />
                <input
                    placeholder="✍️ Author Name"
                    value={form.author}
                    onChange={(e) => setForm({ ...form, author: e.target.value })}
                    required
                />
                <input
                    placeholder="📅 Publication Year"
                    type="number"
                    value={form.year}
                    onChange={(e) => setForm({ ...form, year: e.target.value })}
                    required
                />
                <button>➕ Add Book</button>
            </form>

            {/* Book List */}
            <div className="grid">
                {books.map((book) => (
                    <div className="card" key={book.id}>
                        <h3>📚 {book.title}</h3>
                        <p style={{ color: '#666', fontSize: '0.95rem', margin: '8px 0' }}>✍️ {book.author}</p>
                        <p style={{ color: '#999', fontSize: '0.9rem', margin: '8px 0' }}>📅 {book.year}</p>

                        <div className="actions">
                            <button onClick={() => navigate(`/books/${book.id}`)}>
                                ✏️ Edit
                            </button>
                            <button className="danger" onClick={() => deleteBook(book.id)}>
                                🗑️ Delete
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
