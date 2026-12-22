import { useEffect, useRef, type ReactNode, type SyntheticEvent } from 'react';
import { createPortal } from 'react-dom';
import * as m from 'motion/react-m';
import { twMerge } from 'tailwind-merge';

interface Props {
  children: ReactNode;
  className?: string;
  onClose: () => void;
  labelledBy: string;
}

const Modal = ({ children, className, onClose, labelledBy }: Props) => {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    if (!dialog.open) dialog.showModal();

    return () => {
      dialog.close();
      previouslyFocused?.focus();
    };
  }, []);

  // Escape fires `cancel`. Prevent the instant native close so the parent can
  // unmount us through AnimatePresence and the exit animation can play.
  const handleCancel = (event: SyntheticEvent<HTMLDialogElement>) => {
    event.preventDefault();
    onClose();
  };

  return createPortal(
    <dialog
      ref={dialogRef}
      aria-labelledby={labelledBy}
      onCancel={handleCancel}
      className="fixed inset-0 m-0 h-dvh max-h-none w-full max-w-none overflow-hidden bg-transparent p-0 backdrop:bg-transparent"
    >
      <m.div
        aria-hidden="true"
        className="absolute inset-0 bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <div className="pointer-events-none relative flex h-full items-center justify-center">
        <m.div
          className={twMerge(
            'pointer-events-auto bg-surface w-full h-dvh max-h-dvh overflow-y-auto sm:h-fit sm:w-auto sm:max-h-[90dvh] sm:min-w-md sm:min-h-1/3 md:min-w-xl lg:min-w-1/3 sm:rounded-xl p-5 shadow-md',
            className
          )}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 100 }}
        >
          {children}
        </m.div>
      </div>
    </dialog>,
    document.getElementById('modal') ?? document.body
  );
};

export default Modal;
