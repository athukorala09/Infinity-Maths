import { Lock } from "lucide-react";

function LoginRequiredModal({ open, onClose, onLogin }) {
  if (!open) return null;

  return (
    <div className="login-modal-overlay" role="dialog" aria-modal="true" aria-label="Login required" onClick={onClose}>
      <div className="login-modal" onClick={(e) => e.stopPropagation()}>
        <div className="login-modal-icon">
          <Lock size={28} />
        </div>
        <h3>Login Required</h3>
        <p>Please login to view lesson details</p>
        <div className="login-modal-actions">
          <button type="button" className="login-modal-btn secondary" onClick={onClose}>
            Cancel
          </button>
          <button type="button" className="login-modal-btn primary" onClick={onLogin}>
            Login
          </button>
        </div>
      </div>
    </div>
  );
}

export default LoginRequiredModal;
