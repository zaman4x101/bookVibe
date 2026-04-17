export default function StarRating({ rating, size = 'sm' }) {
  const stars = [];
  const fullStars = Math.floor(rating);
  const hasHalf = rating % 1 >= 0.5;

  for (let i = 0; i < 5; i++) {
    if (i < fullStars) {
      stars.push(<i key={i} className={`fa-solid fa-star star-filled ${size === 'lg' ? 'text-base' : 'text-xs'}`}></i>);
    } else if (i === fullStars && hasHalf) {
      stars.push(<i key={i} className={`fa-solid fa-star-half-stroke star-filled ${size === 'lg' ? 'text-base' : 'text-xs'}`}></i>);
    } else {
      stars.push(<i key={i} className={`fa-regular fa-star star-empty ${size === 'lg' ? 'text-base' : 'text-xs'}`}></i>);
    }
  }

  return (
    <span className="flex items-center gap-0.5">
      {stars}
    </span>
  );
}
