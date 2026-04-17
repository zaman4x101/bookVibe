import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useBooks } from '../context/BookContext';
import StarRating from '../components/StarRating';

function BookListItem({ book, onRemove, listType }) {
  const navigate = useNavigate();
  return (
    <div className="bg-white border border-[#E8E8E8] rounded-2xl p-5 flex flex-col sm:flex-row gap-5 hover:shadow-md transition-shadow duration-200">
      {/* Book Image */}
      <div
        className="w-24 h-32 flex-shrink-0 bg-[#F3F3F3] rounded-xl overflow-hidden flex items-center justify-center cursor-pointer"
        onClick={() => navigate(`/book/${book.bookId}`)}
      >
        <img
          src={book.image}
          alt={book.bookName}
          className="h-full w-auto object-contain p-1"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/80x110/1313AA/FFFFFF?text=Book';
          }}
        />
      </div>

      {/* Book Info */}
      <div className="flex-1">
        <div className="flex flex-wrap gap-2 mb-2">
          {book.tags.map(tag => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>
        <h3
          className="font-playfair font-bold text-lg text-[#131313] mb-1 cursor-pointer hover:text-[#1313AA] transition-colors"
          onClick={() => navigate(`/book/${book.bookId}`)}
        >
          {book.bookName}
        </h3>
        <p className="text-sm text-[#636363] mb-3">By: {book.author}</p>

        {/* Stats Row */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-[#636363]">
          <span className="flex items-center gap-1.5">
            <i className="fa-regular fa-file-lines text-[#1313AA]"></i>
            <span><strong className="text-[#131313]">{book.totalPages}</strong> pages</span>
          </span>
          <span className="flex items-center gap-1.5">
            <i className="fa-solid fa-calendar-days text-[#1313AA]"></i>
            <span>Published: <strong className="text-[#131313]">{book.yearOfPublishing}</strong></span>
          </span>
          <span className="flex items-center gap-1.5">
            <StarRating rating={book.rating} />
            <strong className="text-[#131313]">{book.rating}</strong>
          </span>
        </div>
      </div>

      {/* Remove Button */}
      <div className="flex-shrink-0 flex items-center">
        <button
          onClick={() => onRemove(book.bookId)}
          className="flex items-center gap-1.5 text-xs font-medium text-red-400 hover:text-red-600 border border-red-200 hover:border-red-400 px-3 py-1.5 rounded-lg transition-all duration-200"
        >
          <i className="fa-solid fa-trash-can"></i>
          Remove
        </button>
      </div>
    </div>
  );
}

export default function ListedBooks() {
  const { readList, wishlist, removeFromReadList, removeFromWishlist } = useBooks();
  const [activeTab, setActiveTab] = useState('read');
  const [sortBy, setSortBy] = useState('default');

  const currentList = activeTab === 'read' ? readList : wishlist;
  const removeFn = activeTab === 'read' ? removeFromReadList : removeFromWishlist;

  const sortedList = [...currentList].sort((a, b) => {
    if (sortBy === 'pages') return b.totalPages - a.totalPages;
    if (sortBy === 'rating') return b.rating - a.rating;
    if (sortBy === 'year') return b.yearOfPublishing - a.yearOfPublishing;
    return 0;
  });

  return (
    <main className="page-enter">
      {/* Banner */}
      <div className="detail-hero py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 text-center">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-2">
            Listed Books
          </h1>
          <p className="text-white/70 text-sm">Your personal reading tracker</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        {/* Sort + Tabs Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-8">
          {/* Sort Dropdown */}
          <div className="flex items-center gap-3">
            <span className="text-sm font-medium text-[#636363]">Sort by:</span>
            <div className="dropdown">
              <label tabIndex={0} className="cursor-pointer flex items-center gap-2 border border-[#E8E8E8] rounded-xl px-4 py-2 text-sm font-medium text-[#131313] bg-white hover:border-[#1313AA] transition-colors">
                {sortBy === 'default' ? 'Default' : sortBy === 'pages' ? 'Total Pages' : sortBy === 'rating' ? 'Rating' : 'Year Published'}
                <i className="fa-solid fa-chevron-down text-xs text-[#636363]"></i>
              </label>
              <ul tabIndex={0} className="dropdown-content menu bg-white rounded-xl shadow-xl border border-[#E8E8E8] z-10 w-44 p-2 mt-1">
                {[
                  { value: 'default', label: 'Default' },
                  { value: 'pages', label: 'Total Pages' },
                  { value: 'rating', label: 'Rating' },
                  { value: 'year', label: 'Year Published' },
                ].map(opt => (
                  <li key={opt.value}>
                    <a
                      className={`text-sm py-2 ${sortBy === opt.value ? 'bg-[#eaebff] text-[#1313AA] font-semibold' : 'text-[#131313]'}`}
                      onClick={() => setSortBy(opt.value)}
                    >
                      {opt.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex items-center bg-[#F3F3F3] rounded-xl p-1 gap-1">
            <button
              onClick={() => setActiveTab('read')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'read'
                  ? 'bg-[#1313AA] text-white shadow'
                  : 'text-[#636363] hover:text-[#131313]'
              }`}
            >
              <i className="fa-solid fa-book-open"></i>
              Read Books
              {readList.length > 0 && (
                <span className={`text-xs rounded-full w-5 h-5 flex items-center justify-center leading-none ${activeTab === 'read' ? 'bg-white text-[#1313AA]' : 'bg-[#1313AA] text-white'}`}>
                  {readList.length}
                </span>
              )}
            </button>
            <button
              onClick={() => setActiveTab('wishlist')}
              className={`flex items-center gap-2 px-5 py-2 rounded-lg text-sm font-semibold transition-all duration-200 ${
                activeTab === 'wishlist'
                  ? 'bg-[#1313AA] text-white shadow'
                  : 'text-[#636363] hover:text-[#131313]'
              }`}
            >
              <i className="fa-solid fa-heart"></i>
              Wishlist
              {wishlist.length > 0 && (
                <span className={`text-xs rounded-full w-5 h-5 flex items-center justify-center leading-none ${activeTab === 'wishlist' ? 'bg-white text-[#1313AA]' : 'bg-[#1313AA] text-white'}`}>
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Books List */}
        {sortedList.length > 0 ? (
          <div className="flex flex-col gap-4">
            {sortedList.map(book => (
              <BookListItem
                key={book.bookId}
                book={book}
                onRemove={removeFn}
                listType={activeTab}
              />
            ))}
          </div>
        ) : (
          <div className="text-center py-24 bg-[#F3F3F3] rounded-2xl">
            <i className={`fa-solid ${activeTab === 'read' ? 'fa-book-open' : 'fa-heart'} text-5xl text-[#E8E8E8] mb-4`}></i>
            <h3 className="font-playfair text-xl font-bold text-[#131313] mb-2">
              {activeTab === 'read' ? 'No books read yet' : 'Your wishlist is empty'}
            </h3>
            <p className="text-[#636363] text-sm mb-6">
              {activeTab === 'read'
                ? 'Start reading and mark books as read to see them here.'
                : 'Add books to your wishlist to save them for later.'}
            </p>
            <a href="/" className="btn-accent-custom inline-flex items-center gap-2">
              <i className="fa-solid fa-magnifying-glass"></i>
              Browse Books
            </a>
          </div>
        )}
      </div>
    </main>
  );
}
