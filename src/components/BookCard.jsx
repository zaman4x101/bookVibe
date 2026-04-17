import { useNavigate } from 'react-router-dom';
import StarRating from './StarRating';

export default function BookCard({ book }) {
  const navigate = useNavigate();

  return (
    <div
      className="book-card group"
      onClick={() => navigate(`/book/${book.bookId}`)}
    >
      {/* Image Section */}
      <div className="bg-[#F3F3F3] p-6 flex items-center justify-center h-52 overflow-hidden">
        <img
          src={book.image}
          alt={book.bookName}
          className="h-40 w-auto object-contain group-hover:scale-105 transition-transform duration-300"
          onError={(e) => {
            e.target.src = 'https://via.placeholder.com/120x160/1313AA/FFFFFF?text=Book';
          }}
        />
      </div>

      {/* Content */}
      <div className="p-5">
        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-3">
          {book.tags.map(tag => (
            <span key={tag} className="tag-badge">{tag}</span>
          ))}
        </div>

        {/* Title */}
        <h3 className="font-playfair font-bold text-lg text-[#131313] mb-1 leading-tight line-clamp-2">
          {book.bookName}
        </h3>

        {/* Author */}
        <p className="text-sm text-[#636363] mb-4">By: {book.author}</p>

        {/* Divider */}
        <div className="border-t border-dashed border-[#E8E8E8] pt-4">
          <div className="flex items-center justify-between">
            {/* Rating */}
            <div className="flex items-center gap-2">
              <StarRating rating={book.rating} />
              <span className="text-sm font-medium text-[#131313]">{book.rating}</span>
            </div>
            {/* Pages */}
            <div className="flex items-center gap-1 text-sm text-[#636363]">
              <i className="fa-regular fa-file-lines"></i>
              <span>{book.totalPages} pages</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
