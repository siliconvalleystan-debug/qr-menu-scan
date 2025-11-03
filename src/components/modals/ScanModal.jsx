const ScanModal = ({ isOpen, onClose, tableId }) => {
  return (
    <div
      className={`scan-overlay${isOpen ? ' visible' : ''}`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="scan-modal-title"
      hidden={!isOpen}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
    >
      <div className="scan-modal">
        <h2 id="scan-modal-title">Scan This QR Code</h2>
        <p className="scan-modal-text">
          Point your camera at the code to open the digital menu on your phone.
        </p>
        {tableId && (
          <div className="scan-modal-table">
            <span className="scan-modal-label">Checked in as</span>
            <span className="scan-table-number">{tableId}</span>
          </div>
        )}
        <img
          src="https://media.idownloadblog.com/wp-content/uploads/2022/04/Photo-mode-iPhone-Camera-QR.jpg"
          alt="Phone scanning a QR code"
        />
        <button type="button" className="close-scan" onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  );
};

export default ScanModal;

