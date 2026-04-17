import { useNavigate } from 'react-router-dom';
import books from '../data/books';
import BookCard from '../components/BookCard';

export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="page-enter">
      {/* Hero Section */}
      <section className="hero-bg">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16 md:py-20">
          <div className="flex flex-col md:flex-row items-center justify-between gap-10">
            {/* Text */}
            <div className="flex-1 max-w-xl">
              <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-[#131313] leading-tight mb-6">
                Books to freshen up your{' '}
                <span className="text-[#1313AA]">Bookshelf</span>
              </h1>
              <p className="text-[#636363] text-base md:text-lg leading-relaxed mb-8">
                Discover your next favorite book. Explore our curated collection of classics, 
                fiction, fantasy, and more. Track what you've read and what you want to read next.
              </p>
              <div className="flex flex-wrap gap-4">
                <button
                  onClick={() => document.getElementById('books-section').scrollIntoView({ behavior: 'smooth' })}
                  className="btn-accent-custom text-base px-7 py-3"
                >
                  Explore The Books
                </button>
                <button
                  onClick={() => navigate('/listed-books')}
                  className="btn-outline-custom text-base px-7 py-3"
                >
                  My List
                </button>
              </div>
            </div>

            {/* Hero Book Image */}
            <div className="flex-1 flex justify-center md:justify-end">
              <div className="relative">
                {/* Background circle decoration */}
                <div className="absolute inset-0 m-auto w-64 h-64 bg-[#1313AA] rounded-full opacity-10 blur-3xl"></div>
                <div className="relative bg-white rounded-2xl shadow-2xl p-8 w-72">
                  <img
                    src="https://i.ibb.co.com/xS8YvxL/81m-CE-uclx-L-UF1000-1000-QL80.jpg"
                    alt="Featured Book"
                    className="w-full h-56 object-contain book-float"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/200x280/1313AA/FFFFFF?text=Featured';
                    }}
                  />
                  <div className="mt-4 text-center">
                    <p className="font-playfair font-bold text-[#131313]">The Hobbit</p>
                    <p className="text-xs text-[#636363] mt-1">J.R.R. Tolkien</p>
                    <div className="flex items-center justify-center gap-1 mt-2">
                      <i className="fa-solid fa-star text-[#FFAD33] text-xs"></i>
                      <span className="text-sm font-semibold">4.9</span>
                      <span className="text-xs text-[#636363]">(Fantasy)</span>
                    </div>
                  </div>
                </div>
                {/* Floating stats card */}
                <div className="absolute -bottom-4 -left-8 bg-white rounded-xl shadow-lg p-3 border border-[#E8E8E8]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#e8f9e5] rounded-lg flex items-center justify-center">
                      <i className="fa-solid fa-book text-[#23BE0A] text-sm"></i>
                    </div>
                    <div>
                      <p className="text-xs text-[#636363]">Total Books</p>
                      <p className="font-bold text-[#131313] text-sm">{books.length} Books</p>
                    </div>
                  </div>
                </div>
                {/* Category card */}
                <div className="absolute -top-4 -right-8 bg-white rounded-xl shadow-lg p-3 border border-[#E8E8E8]">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-[#eaebff] rounded-lg flex items-center justify-center">
                      <i className="fa-solid fa-layer-group text-[#1313AA] text-sm"></i>
                    </div>
                    <div>
                      <p className="text-xs text-[#636363]">Categories</p>
                      <p className="font-bold text-[#131313] text-sm">4 Genres</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Books Section */}
      <section id="books-section" className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 py-16">
        {/* Section Header */}
        <div className="text-center mb-12">
          <span className="section-tag mb-4">
            <i className="fa-solid fa-star"></i>
            Featured Collection
          </span>
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#131313] mt-3">
            Books of This Year
          </h2>
          <p className="text-[#636363] mt-3 max-w-md mx-auto">
            Explore our hand-picked selection of must-read books across all genres
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {books.map(book => (
            <BookCard key={book.bookId} book={book} />
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#131313] text-white py-10 mt-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-[#1313AA] rounded-lg flex items-center justify-center">
                <i className="fa-solid fa-book-open text-white text-sm"></i>
              </div>
              <span className="font-playfair text-lg font-bold">BookVibe</span>
            </div>
            <p className="text-sm text-[#636363]">© 2024 BookVibe. All rights reserved.</p>
            <div className="flex items-center gap-4">
              <a href="#" className="text-[#636363] hover:text-white transition-colors">
                <i className="fa-brands fa-twitter text-lg"></i>
              </a>
              <a href="#" className="text-[#636363] hover:text-white transition-colors">
                <i className="fa-brands fa-instagram text-lg"></i>
              </a>
              <a href="#" className="text-[#636363] hover:text-white transition-colors">
                <i className="fa-brands fa-facebook text-lg"></i>
              </a>
            </div>
          </div>
        </div>
      </footer>
    </main>
  );
}
