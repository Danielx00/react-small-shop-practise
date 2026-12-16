import { useRef } from 'react';
import { createPortal } from 'react-dom';
import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
  onClose: () => void;
}
const Modal = ({ children, className, onClose }: Props) => {
  const dialog = useRef<HTMLDialogElement | null>(null);

  return createPortal(
    <>
      <motion.div
        className="fixed inset-0 z-999 bg-black/30 backdrop-blur-sm"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
      />
      <motion.dialog
        className={`bg-surface min-w-full h-dvh max-h-dvh overflow-y-auto sm:h-fit sm:min-w-md sm:min-h-1/3 md:min-w-xl  lg:min-w-1/3 rounded-xl m-auto p-5 shadow-md fixed inset-0 z-1000 ${className ?? ''}`}
        ref={dialog}
        variants={{
          hidden: { opacity: 0, y: 100 },
          visible: { opacity: 1, y: 0 },
        }}
        initial="hidden"
        animate="visible"
        exit="hidden"
        open
        onClose={onClose}
      >
        {children}
      </motion.dialog>
    </>,
    document.getElementById('modal')!
  );
};

export default Modal;
