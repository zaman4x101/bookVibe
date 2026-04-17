import { createContext, useContext, useState } from 'react';

const BookContext = createContext();

export function BookProvider({ children }) {
  const [readList, setReadList] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [toast, setToast] = useState(null);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToReadList = (book) => {
    if (wishlist.find(b => b.bookId === book.bookId)) {
      showToast('Remove from Wishlist first to add to Read list!', 'warning');
      return false;
    }
    if (readList.find(b => b.bookId === book.bookId)) {
      showToast('Already in Read list!', 'info');
      return false;
    }
    setReadList(prev => [...prev, book]);
    showToast(`"${book.bookName}" added to Read list!`, 'success');
    return true;
  };

  const addToWishlist = (book) => {
    if (readList.find(b => b.bookId === book.bookId)) {
      showToast('Remove from Read list first to add to Wishlist!', 'warning');
      return false;
    }
    if (wishlist.find(b => b.bookId === book.bookId)) {
      showToast('Already in Wishlist!', 'info');
      return false;
    }
    setWishlist(prev => [...prev, book]);
    showToast(`"${book.bookName}" added to Wishlist!`, 'success');
    return true;
  };

  const removeFromReadList = (bookId) => {
    setReadList(prev => prev.filter(b => b.bookId !== bookId));
  };

  const removeFromWishlist = (bookId) => {
    setWishlist(prev => prev.filter(b => b.bookId !== bookId));
  };

  const isInReadList = (bookId) => readList.some(b => b.bookId === bookId);
  const isInWishlist = (bookId) => wishlist.some(b => b.bookId === bookId);

  const totalReadPages = readList.reduce((sum, b) => sum + b.totalPages, 0);

  return (
    <BookContext.Provider value={{
      readList,
      wishlist,
      toast,
      addToReadList,
      addToWishlist,
      removeFromReadList,
      removeFromWishlist,
      isInReadList,
      isInWishlist,
      totalReadPages,
    }}>
      {children}
    </BookContext.Provider>
  );
}

export const useBooks = () => useContext(BookContext);
