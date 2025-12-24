import { BrowserRouter, Routes, Route } from "react-router-dom";
import { BookProvider } from "./BookContext";
import BookList from "./components/BookList";
import BookDetail from "./components/BookDetail";
import "./style.css";

export default function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetail />} />
        </Routes>
      </BrowserRouter>
    </BookProvider>
  );
}
