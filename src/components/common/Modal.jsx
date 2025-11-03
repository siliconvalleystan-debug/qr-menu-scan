const Modal = ({ 
  isOpen, 
  onClose, 
  title, 
  children, 
  className = '',
  onClickBackdrop,
  'aria-labelledby': ariaLabelledBy,
  'aria-describedby': ariaDescribedBy
}) => {
  const handleBackdropClick = (event) => {
    if (event.target === event.currentTarget && onClickBackdrop) {
      onClickBackdrop();
    }
  };

  if (!isOpen) {
    return null;
  }

  return (
    <div
      className={`modal-overlay${isOpen ? ' modal-overlay--visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby={ariaLabelledBy}
      aria-describedby={ariaDescribedBy}
      hidden={!isOpen}
      onClick={handleBackdropClick}
    >
      <div className={`modal-content ${className}`}>
        {title && <h2>{title}</h2>}
        {children}
      </div>
    </div>
  );
};

export default Modal;

