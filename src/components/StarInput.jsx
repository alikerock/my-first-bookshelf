export default function StarInput({ value, onChange }) {
  return (
    <div className="stars-input" role="radiogroup" aria-labelledby="ratingLabel">
      {[1, 2, 3, 4, 5].map((n) => (
        <button
          key={n}
          type="button"
          role="radio"
          aria-checked={n === value}
          aria-label={`${n}점`}
          className={`star${n <= value ? ' on' : ''}`}
          onClick={() => onChange(n)}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
            <path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.7l5.9-.8z" />
          </svg>
        </button>
      ))}
    </div>
  );
}
