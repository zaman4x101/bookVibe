import { useNavigate } from 'react-router-dom';

export default function NotFound() {
  const navigate = useNavigate();
  return (
    <div className="min-h-[80vh] flex flex-col items-center justify-center page-enter px-4">
      <div className="text-center max-w-md">
        <div className="font-playfair text-8xl font-bold text-[#E8E8E8] mb-4">404</div>
        <div className="w-20 h-20 bg-[#eaebff] rounded-2xl flex items-center justify-center mx-auto mb-6">
          <i className="fa-solid fa-book-open text-3xl text-[#1313AA]"></i>
        </div>
        <h2 className="font-playfair text-2xl font-bold text-[#131313] mb-3">Page Not Found</h2>
        <p className="text-[#636363] mb-8">
          Looks like this page went missing from the bookshelf. Let's get you back to the collection.
        </p>
        <button onClick={() => navigate('/')} className="btn-accent-custom inline-flex items-center gap-2">
          <i className="fa-solid fa-house"></i>
          Back to Home
        </button>
      </div>
    </div>
  );
}
