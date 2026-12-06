'use client';

import React, { useEffect } from 'react';

export interface CustomDialogConfig {
  mode: 'alert' | 'confirm';
  title: string;
  message: string;
  confirmText?: string;
  cancelText?: string;
  tone?: 'primary' | 'danger';
  onConfirm?: () => void;
}

interface CustomDialogProps {
  dialog: CustomDialogConfig | null;
  onClose: () => void;
}

export function CustomDialog({ dialog, onClose }: CustomDialogProps) {
  useEffect(() => {
    if (!dialog) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'Enter' && dialog.mode === 'alert') {
        e.preventDefault();
        dialog.onConfirm?.();
        onClose();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [dialog, onClose]);

  if (!dialog) return null;

  const isDanger = dialog.tone === 'danger';

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="c-dialog-title"
      onClick={onClose}
    >
      <div className="c-dialog-card" onClick={(e) => e.stopPropagation()}>
        <div className="c-dialog-top">
          <div className="c-dialog-icon" aria-hidden="true">
            {isDanger ? (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <path
                  d="M12 9v4m0 4h.01M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            ) : (
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                <circle cx="12" cy="12" r="9.5" stroke="currentColor" strokeWidth="1.9" />
                <path
                  d="M12 8v4m0 4h.01"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  strokeLinecap="round"
                />
              </svg>
            )}
          </div>
          <div className="c-dialog-copy">
            <h3 id="c-dialog-title" className="c-dialog-title">
              {dialog.title}
            </h3>
            <p className="c-dialog-msg">{dialog.message}</p>
          </div>
        </div>

        <div className="c-dialog-actions">
          {dialog.mode === 'confirm' && (
            <button type="button" className="btn btn-outline btn-sm" onClick={onClose}>
              {dialog.cancelText || 'Batal'}
            </button>
          )}
          <button
            type="button"
            className={`btn btn-sm ${isDanger ? 'btn-danger' : 'btn-primary'}`}
            onClick={() => {
              dialog.onConfirm?.();
              onClose();
            }}
          >
            {dialog.confirmText || (dialog.mode === 'confirm' ? 'Ya, Lanjutkan' : 'Mengerti')}
          </button>
        </div>
      </div>
    </div>
  );
}
