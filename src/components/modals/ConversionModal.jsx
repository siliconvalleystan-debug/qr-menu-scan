import { CONVERSION_URL } from '../../constants/app';

const ConversionModal = ({ isOpen, onClose, onCreateAccount }) => {
  const handleCreateAccount = () => {
    window.open(CONVERSION_URL, '_blank', 'noopener');
    onCreateAccount();
  };

  return (
    <div
      className={`conversion-overlay${isOpen ? ' visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="conversion-title"
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="conversion-card">
        <span className="conversion-emoji" aria-hidden="true">🎉</span>
        <h2 id="conversion-title" className="conversion-title">
          Great job! Your order is on the way.
        </h2>
        <p className="conversion-subtitle">
          Create a HungryTiger account now and enjoy ৳600 bonus credits for your next visit!
        </p>
        <div className="conversion-actions">
          <button type="button" className="conversion-primary" onClick={handleCreateAccount}>
            Create Account
          </button>
          <button type="button" className="conversion-secondary" onClick={onClose}>
            Maybe Later
          </button>
        </div>
      </div>
    </div>
  );
};

export default ConversionModal;

