export default function Stars({ rating, big = false }) {
  return (
    <span className={`stars${big ? ' big' : ''}`} aria-label={`별점 ${rating}점`}>
      {'★'.repeat(rating) + '☆'.repeat(5 - rating)}
    </span>
  );
}
