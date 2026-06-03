const ErrorMessage = ({ message, onRetry }) => {
  return (
    <div className="error fade-in">
      <p className="error-message">{message}</p>
      {onRetry && (
        <button onClick={onRetry} className="retry-btn">
          Try Again
        </button>
      )}
    </div>
  );
};

export default ErrorMessage;