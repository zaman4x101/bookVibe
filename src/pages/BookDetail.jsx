import { useParams, useNavigate } from 'react-router-dom';
import books from '../data/books';
import { useBooks } from '../context/BookContext';
import StarRating from '../components/StarRating';

export default function BookDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToReadList, addToWishlist, isInReadList, isInWishlist } = useBooks();
  const book = books.find(b => b.bookId === parseInt(id));

  if (!book) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center page-enter">
        <div className="text-center">
          <i className="fa-solid fa-book-open text-6xl text-[#E8E8E8] mb-4"></i>
          <h2 className="font-playfair text-2xl font-bold text-[#131313] mb-2">Book Not Found</h2>
          <p className="text-[#636363] mb-6">The book you're looking for doesn't exist.</p>
          <button onClick={() => navigate('/')} className="btn-accent-custom">
            Back to Home
          </button>
        </div>
      </div>
    );
  }

  const inRead = isInReadList(book.bookId);
  const inWish = isInWishlist(book.bookId);

  return (
    <main className="page-enter">
      {/* Hero Banner */}
      <div className="detail-hero py-10 mb-0">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex items-center gap-2 text-white/70 text-sm mb-6 cursor-pointer" onClick={() => navigate(-1)}>
            <i className="fa-solid fa-arrow-left"></i>
            <span>Back to Books</span>
          </div>
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white text-center">
            Book Details
          </h1>
        </div>
      </div>

      {/* Detail Content */}
      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10 -mt-2">
        <div className="bg-white rounded-2xl shadow-xl border border-[#E8E8E8] overflow-hidden">
          <div className="flex flex-col md:flex-row gap-0">
            {/* Left: Image */}
            <div className="md:w-80 flex-shrink-0 bg-[#F3F3F3] flex items-center justify-center p-8 min-h-64">
              <img
                src={book.image}
                alt={book.bookName}
                className="max-h-64 w-auto object-contain drop-shadow-xl"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/180x240/1313AA/FFFFFF?text=Book';
                }}
              />
            </div>

            {/* Right: Info */}
            <div className="flex-1 p-8">
              {/* Category Badge */}
              <span className="inline-flex items-center gap-1.5 bg-[#eaebff] text-[#1313AA] text-xs font-semibold px-3 py-1 rounded-full mb-4">
                <i className="fa-solid fa-tag text-xs"></i>
                {book.category}
              </span>

              {/* Title */}
              <h2 className="font-playfair text-2xl md:text-3xl font-bold text-[#131313] mb-2 leading-tight">
                {book.bookName}
              </h2>

              {/* Author */}
              <p className="text-[#636363] font-medium mb-4">
                By <span className="text-[#131313] font-semibold">{book.author}</span>
              </p>

              {/* Divider */}
              <div className="border-t border-dashed border-[#E8E8E8] my-4"></div>

              {/* Tags */}
              <div className="flex flex-wrap gap-2 mb-5">
                {book.tags.map(tag => (
                  <span key={tag} className="tag-badge">{tag}</span>
                ))}
              </div>

              {/* Stats Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="text-center bg-[#F3F3F3] rounded-xl p-3">
                  <p className="text-xs text-[#636363] mb-1">Rating</p>
                  <p className="font-bold text-[#131313]">{book.rating}</p>
                  <div className="flex justify-center mt-1">
                    <StarRating rating={book.rating} />
                  </div>
                </div>
                <div className="text-center bg-[#F3F3F3] rounded-xl p-3">
                  <p className="text-xs text-[#636363] mb-1">Pages</p>
                  <p className="font-bold text-[#131313]">{book.totalPages}</p>
                  <p className="text-xs text-[#636363]">pages</p>
                </div>
                <div className="text-center bg-[#F3F3F3] rounded-xl p-3">
                  <p className="text-xs text-[#636363] mb-1">Published</p>
                  <p className="font-bold text-[#131313]">{book.yearOfPublishing}</p>
                  <p className="text-xs text-[#636363]">year</p>
                </div>
                <div className="text-center bg-[#F3F3F3] rounded-xl p-3">
                  <p className="text-xs text-[#636363] mb-1">Publisher</p>
                  <p className="font-bold text-[#131313] text-xs leading-tight">{book.publisher}</p>
                </div>
              </div>

              {/* Divider */}
              <div className="border-t border-dashed border-[#E8E8E8] my-4"></div>

              {/* Review */}
              <div className="mb-6">
                <h3 className="font-playfair font-bold text-[#131313] mb-2 text-lg">Review</h3>
                <p className="text-[#636363] text-sm leading-relaxed line-clamp-4">
                  {book.review}
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => addToReadList(book)}
                  disabled={inRead}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    inRead
                      ? 'bg-[#23BE0A] text-white cursor-not-allowed opacity-70'
                      : 'bg-[#23BE0A] text-white hover:bg-transparent hover:text-[#23BE0A] border border-[#23BE0A]'
                  }`}
                >
                  <i className={`fa-solid ${inRead ? 'fa-circle-check' : 'fa-book-open'}`}></i>
                  {inRead ? 'Already Read' : 'Read'}
                </button>

                <button
                  onClick={() => addToWishlist(book)}
                  disabled={inWish}
                  className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold transition-all duration-200 ${
                    inWish
                      ? 'bg-[#1313AA] text-white cursor-not-allowed opacity-70'
                      : 'bg-transparent text-[#131313] hover:bg-[#131313] hover:text-white border border-[#131313]'
                  }`}
                >
                  <i className={`fa-solid ${inWish ? 'fa-heart' : 'fa-heart'}`}></i>
                  {inWish ? 'Wishlisted' : 'Wishlist'}
                </button>

                <button
                  onClick={() => navigate('/')}
                  className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-[#636363] border border-[#E8E8E8] hover:border-[#131313] hover:text-[#131313] transition-all duration-200"
                >
                  <i className="fa-solid fa-arrow-left"></i>
                  Back
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full Review */}
        <div className="bg-white rounded-2xl shadow-sm border border-[#E8E8E8] mt-6 p-8">
          <h3 className="font-playfair font-bold text-xl text-[#131313] mb-4 flex items-center gap-2">
            <i className="fa-solid fa-quote-left text-[#1313AA]"></i>
            Full Review
          </h3>
          <p className="text-[#636363] leading-relaxed">{book.review}</p>
        </div>
      </div>
    </main>
  );
}
