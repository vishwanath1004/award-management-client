import React, { useEffect, useRef } from "react";

const FONT_STACK =
  "'Inter', 'Poppins', -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const styles = {
  overlay: {
    position: "fixed",
    inset: 0,
    background: "rgba(15, 23, 42, 0.45)",
    backdropFilter: "blur(2px)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
    zIndex: 1000,
  },
  dialog: {
    width: "100%",
    maxWidth: 400,
    background: "#ffffff",
    borderRadius: 16,
    padding: 28,
    boxShadow: "0 24px 60px rgba(15, 23, 42, 0.25)",
    fontFamily: FONT_STACK,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: 12,
    background: "#fef2f2",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 16,
  },
  title: {
    margin: 0,
    fontSize: 18,
    fontWeight: 700,
    color: "#111827",
  },
  message: {
    marginTop: 8,
    marginBottom: 0,
    fontSize: 14,
    lineHeight: 1.6,
    color: "#6B7280",
  },
  actions: {
    display: "flex",
    justifyContent: "flex-end",
    gap: 10,
    marginTop: 24,
  },
  cancelButton: {
    padding: "10px 18px",
    borderRadius: 10,
    border: "1px solid #E5E7EB",
    background: "#fff",
    color: "#374151",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: FONT_STACK,
  },
  confirmButton: {
    padding: "10px 18px",
    borderRadius: 10,
    border: "1px solid #DC2626",
    background: "#DC2626",
    color: "#fff",
    fontSize: 14,
    fontWeight: 600,
    cursor: "pointer",
    fontFamily: FONT_STACK,
  },
};

function WarningIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      width="22"
      height="22"
      fill="none"
      stroke="#DC2626"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M15 17l5-5-5-5" />
      <path d="M20 12H9" />
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
    </svg>
  );
}

export default function ConfirmDialog({
  open,
  title = "Are you sure?",
  message = "",
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
}) {
  const confirmRef = useRef(null);

  useEffect(() => {
    if (!open) {
      return undefined;
    }

    confirmRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCancel?.();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open, onCancel]);

  if (!open) {
    return null;
  }

  return (
    <div
      style={styles.overlay}
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCancel?.();
        }
      }}
    >
      <style>{`
        @keyframes sgconfirm-fade-in {
          from { opacity: 0; transform: translateY(8px) scale(0.98); }
          to { opacity: 1; transform: translateY(0) scale(1); }
        }
        .sgconfirm-dialog {
          animation: sgconfirm-fade-in 0.18s ease both;
        }
        .sgconfirm-cancel {
          transition: border-color 0.15s ease, background-color 0.15s ease;
        }
        .sgconfirm-cancel:hover {
          border-color: #CBD5E1;
          background: #F9FAFB;
        }
        .sgconfirm-confirm {
          transition: background-color 0.15s ease, border-color 0.15s ease, transform 0.15s ease;
        }
        .sgconfirm-confirm:hover {
          background: #B91C1C;
          border-color: #B91C1C;
        }
        .sgconfirm-confirm:active,
        .sgconfirm-cancel:active {
          transform: scale(0.98);
        }
        .sgconfirm-cancel:focus-visible,
        .sgconfirm-confirm:focus-visible {
          outline: 2px solid #2563EB;
          outline-offset: 2px;
        }
      `}</style>

      <div
        role="alertdialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        aria-describedby={message ? "confirm-dialog-message" : undefined}
        className="sgconfirm-dialog"
        style={styles.dialog}
      >
        <div style={styles.iconWrap}>
          <WarningIcon />
        </div>

        <h2 id="confirm-dialog-title" style={styles.title}>
          {title}
        </h2>
        {message && (
          <p id="confirm-dialog-message" style={styles.message}>
            {message}
          </p>
        )}

        <div style={styles.actions}>
          <button
            type="button"
            className="sgconfirm-cancel"
            style={styles.cancelButton}
            onClick={onCancel}
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            ref={confirmRef}
            className="sgconfirm-confirm"
            style={styles.confirmButton}
            onClick={onConfirm}
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
