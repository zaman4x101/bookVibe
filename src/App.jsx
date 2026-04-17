import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { BookProvider } from './context/BookContext';
import Navbar from './components/Navbar';
import Toast from './components/Toast';
import Home from './pages/Home';
import BookDetail from './pages/BookDetail';
import ListedBooks from './pages/ListedBooks';
import PagesToRead from './pages/PagesToRead';
import NotFound from './pages/NotFound';

function App() {
  return (
    <BookProvider>
      <BrowserRouter>
        <div className="min-h-screen bg-white">
          <Navbar />
          <Toast />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/book/:id" element={<BookDetail />} />
            <Route path="/listed-books" element={<ListedBooks />} />
            <Route path="/pages-to-read" element={<PagesToRead />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </div>
      </BrowserRouter>
    </BookProvider>
  );
}

export default App;
