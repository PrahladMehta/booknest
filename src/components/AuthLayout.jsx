import BookStack from './BookStack';

export default function AuthLayout({ heading, highlight, subheading, children }) {
  return (
    <div className="container page auth-page">
      <div className="auth-card">
        <div className="auth-card__art">
          <h1>
            {heading} <span>{highlight}</span>
          </h1>
          <p>{subheading}</p>
          <BookStack />
        </div>
        <div className="auth-card__form">{children}</div>
      </div>
    </div>
  );
}
