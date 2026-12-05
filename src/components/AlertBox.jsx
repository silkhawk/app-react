export default function AlertBox({
  variant = "info",
  title,
  message,
  onClose,
  children,
}) {
  return (
    <div
      className={`alert alert-${variant} alert-dismissible fade show shadow-sm`}
      role="alert"
    >
      <div className="d-flex justify-content-between align-items-start gap-2">
        <div>
          {title && <h6 className="alert-heading fw-bold mb-1">{title}</h6>}
          {message && <p className="mb-0 small">{message}</p>}
          {children}
        </div>

        {onClose && (
          <button
            type="button"
            className="btn-close"
            aria-label="Tutup"
            onClick={onClose}
          />
        )}
      </div>
    </div>
  );
}
