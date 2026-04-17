import { useNavigate } from 'react-router-dom';
import { useBooks } from '../context/BookContext';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

const COLORS = ['#1313AA', '#23BE0A', '#FFAD33', '#FF6B6B', '#9C27B0', '#00BCD4', '#FF5722', '#607D8B', '#795548'];

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-white border border-[#E8E8E8] rounded-xl shadow-xl p-4">
        <p className="font-playfair font-bold text-[#131313] text-sm mb-1">{label}</p>
        <p className="text-[#1313AA] font-semibold">
          <i className="fa-regular fa-file-lines mr-1"></i>
          {payload[0].value} pages
        </p>
      </div>
    );
  }
  return null;
};

export default function PagesToRead() {
  const { readList, totalReadPages } = useBooks();
  const navigate = useNavigate();

  const chartData = readList.map(book => ({
    name: book.bookName.length > 18 ? book.bookName.slice(0, 18) + '…' : book.bookName,
    fullName: book.bookName,
    pages: book.totalPages,
  }));

  return (
    <main className="page-enter">
      {/* Banner */}
      <div className="detail-hero py-10">
        <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16 text-center">
          <h1 className="font-playfair text-3xl md:text-4xl font-bold text-white mb-2">
            Pages To Read
          </h1>
          <p className="text-white/70 text-sm">Your reading progress visualized</p>
        </div>
      </div>

      <div className="max-w-5xl mx-auto px-4 md:px-8 py-10">
        {readList.length > 0 ? (
          <>
            {/* Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-10">
              <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-[#eaebff] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="fa-solid fa-book text-[#1313AA] text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-[#131313] font-playfair">{readList.length}</p>
                <p className="text-sm text-[#636363] mt-1">Books Read</p>
              </div>
              <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-[#e8f9e5] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="fa-regular fa-file-lines text-[#23BE0A] text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-[#131313] font-playfair">{totalReadPages.toLocaleString()}</p>
                <p className="text-sm text-[#636363] mt-1">Total Pages</p>
              </div>
              <div className="bg-white border border-[#E8E8E8] rounded-2xl p-6 text-center shadow-sm">
                <div className="w-12 h-12 bg-[#fff3e0] rounded-xl flex items-center justify-center mx-auto mb-3">
                  <i className="fa-solid fa-chart-bar text-[#FFAD33] text-xl"></i>
                </div>
                <p className="text-2xl font-bold text-[#131313] font-playfair">
                  {readList.length > 0 ? Math.round(totalReadPages / readList.length) : 0}
                </p>
                <p className="text-sm text-[#636363] mt-1">Avg Pages/Book</p>
              </div>
            </div>

            {/* Chart */}
            <div className="bg-white border border-[#E8E8E8] rounded-2xl shadow-sm p-6 md:p-8">
              <h2 className="font-playfair font-bold text-xl text-[#131313] mb-1">
                Pages by Book
              </h2>
              <p className="text-sm text-[#636363] mb-8">A visual breakdown of your reading list by page count</p>

              <ResponsiveContainer width="100%" height={380}>
                <BarChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 80 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#F3F3F3" vertical={false} />
                  <XAxis
                    dataKey="name"
                    tick={{ fill: '#636363', fontSize: 11 }}
                    angle={-35}
                    textAnchor="end"
                    interval={0}
                    height={90}
                    tickLine={false}
                    axisLine={{ stroke: '#E8E8E8' }}
                  />
                  <YAxis
                    tick={{ fill: '#636363', fontSize: 11 }}
                    tickLine={false}
                    axisLine={false}
                    tickFormatter={v => `${v}`}
                  />
                  <Tooltip content={<CustomTooltip />} cursor={{ fill: '#F3F3F3', radius: 4 }} />
                  <Bar dataKey="pages" radius={[8, 8, 0, 0]} maxBarSize={55}>
                    {chartData.map((_, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>

            {/* Book list mini */}
            <div className="mt-8 bg-white border border-[#E8E8E8] rounded-2xl shadow-sm overflow-hidden">
              <div className="p-6 border-b border-[#E8E8E8]">
                <h3 className="font-playfair font-bold text-lg text-[#131313]">Book Breakdown</h3>
              </div>
              <div className="divide-y divide-[#E8E8E8]">
                {readList.map((book, idx) => (
                  <div
                    key={book.bookId}
                    className="flex items-center gap-4 p-4 hover:bg-[#F3F3F3] cursor-pointer transition-colors"
                    onClick={() => navigate(`/book/${book.bookId}`)}
                  >
                    <div
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ backgroundColor: COLORS[idx % COLORS.length] }}
                    ></div>
                    <div className="flex-1 min-w-0">
                      <p className="font-medium text-[#131313] text-sm truncate">{book.bookName}</p>
                      <p className="text-xs text-[#636363]">{book.author}</p>
                    </div>
                    <div className="flex-shrink-0 text-right">
                      <p className="font-bold text-[#131313] text-sm">{book.totalPages}</p>
                      <p className="text-xs text-[#636363]">pages</p>
                    </div>
                    <div className="w-24 bg-[#F3F3F3] rounded-full h-2 flex-shrink-0">
                      <div
                        className="h-2 rounded-full"
                        style={{
                          width: `${(book.totalPages / Math.max(...readList.map(b => b.totalPages))) * 100}%`,
                          backgroundColor: COLORS[idx % COLORS.length],
                        }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-28 bg-[#F3F3F3] rounded-2xl">
            <div className="w-20 h-20 bg-white rounded-2xl shadow flex items-center justify-center mx-auto mb-6">
              <i className="fa-solid fa-chart-bar text-4xl text-[#E8E8E8]"></i>
            </div>
            <h3 className="font-playfair text-xl font-bold text-[#131313] mb-3">No Reading Data Yet</h3>
            <p className="text-[#636363] text-sm mb-6 max-w-xs mx-auto">
              Mark books as "Read" to see your reading statistics and page count visualized here.
            </p>
            <button onClick={() => navigate('/')} className="btn-accent-custom inline-flex items-center gap-2">
              <i className="fa-solid fa-book-open"></i>
              Browse Books
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
