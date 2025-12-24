import { createContext, useReducer, useEffect } from "react";

export const BookContext = createContext();

// Initial state
const initialState = {
    books: [],
};

// Action types
const ADD_BOOK = "ADD_BOOK";
const UPDATE_BOOK = "UPDATE_BOOK";
const DELETE_BOOK = "DELETE_BOOK";

// Reducer
function bookReducer(state, action) {
    switch (action.type) {
        case ADD_BOOK:
            return { books: [...state.books, action.payload] };

        case UPDATE_BOOK:
            return {
                books: state.books.map((book) =>
                    book.id === action.payload.id ? action.payload : book
                ),
            };

        case DELETE_BOOK:
            return {
                books: state.books.filter((book) => book.id !== action.payload),
            };

        default:
            return state;
    }
}

// Provider
export function BookProvider({ children }) {
    const [state, dispatch] = useReducer(bookReducer, initialState);

    // Initialize mock data
    useEffect(() => {
        dispatch({
            type: ADD_BOOK,
            payload: { id: "1", title: "Clean Code", author: "Robert C. Martin", year: 2008 },
        });
        dispatch({
            type: ADD_BOOK,
            payload: { id: "2", title: "The Pragmatic Programmer", author: "Andy Hunt", year: 1999 },
        });
        dispatch({
            type: ADD_BOOK,
            payload: { id: "3", title: "You Don’t Know JS", author: "Kyle Simpson", year: 2015 },
        });
        dispatch({
            type: ADD_BOOK,
            payload: { id: "4", title: "Design Patterns", author: "Erich Gamma", year: 1994 },
        });
    }, []);

    // Convenience functions
    const addBook = (book) => dispatch({ type: ADD_BOOK, payload: book });
    const updateBook = (book) => dispatch({ type: UPDATE_BOOK, payload: book });
    const deleteBook = (id) => dispatch({ type: DELETE_BOOK, payload: id });

    return (
        <BookContext.Provider
            value={{ books: state.books, addBook, updateBook, deleteBook }}
        >
            {children}
        </BookContext.Provider>
    );
}
