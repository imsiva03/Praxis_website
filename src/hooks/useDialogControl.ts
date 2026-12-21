import { useEffect, useRef } from 'react';

/**
 * Coordinates native top-layer <dialog> open/close state, Escape cancellation,
 * and cross-browser light-dismiss backdrop clicks (fallback when `closedby="any"`
 * is unsupported).
 */
export function useDialogControl(isOpen: boolean, onClose: () => void) {
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const lastFocusedRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      if (!dialog.open) {
        lastFocusedRef.current = document.activeElement as HTMLElement | null;
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
      lastFocusedRef.current?.focus({ preventScroll: true });
    }
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      onClose();
      lastFocusedRef.current?.focus({ preventScroll: true });
    };

    const handleCancel = (event: Event) => {
      event.preventDefault();
      onClose();
    };

    const handleBackdropClick = (event: MouseEvent) => {
      const supportsClosedBy = 'closedBy' in HTMLDialogElement.prototype;
      if (!supportsClosedBy && event.target === dialog) {
        onClose();
      } else if (event.target === dialog) {
        // Ensure backdrop clicks sync React state even when closedBy handles dismissal
        onClose();
      }
    };

    dialog.addEventListener('close', handleClose);
    dialog.addEventListener('cancel', handleCancel);
    dialog.addEventListener('click', handleBackdropClick);

    return () => {
      dialog.removeEventListener('close', handleClose);
      dialog.removeEventListener('cancel', handleCancel);
      dialog.removeEventListener('click', handleBackdropClick);
    };
  }, [onClose]);

  return dialogRef;
}
