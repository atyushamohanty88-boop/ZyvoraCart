import React, { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { IoCloseOutline } from 'react-icons/io5';

const Drawer = ({
  isOpen,
  onClose,
  title,
  children,
  size = 'md', // sm, md, lg
}) => {
  const shouldReduceMotion = useReducedMotion();

  // Close drawer on escape key
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Prevent background scroll when drawer is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const sizeClasses = {
    sm: 'max-w-md',
    md: 'max-w-lg',
    lg: 'max-w-xl',
  };

  const backdropVariants = {
    closed: { opacity: 0 },
    open: { opacity: 1 },
  };

  const drawerVariants = {
    closed: { x: '100%' },
    open: { x: 0 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop Overlay */}
          <motion.div
            className="fixed inset-0 bg-ink/40 backdrop-blur-[2px]"
            initial="closed"
            animate="open"
            exit="closed"
            variants={backdropVariants}
            transition={shouldReduceMotion ? { duration: 0.05 } : { duration: 0.3, ease: 'easeInOut' }}
            onClick={onClose}
          />

          {/* Drawer Content Sheet */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title || "Drawer Panel"}
            className={`relative w-full ${sizeClasses[size]} h-full bg-chalk border-l border-mist shadow-2xl flex flex-col z-10`}
            initial="closed"
            animate="open"
            exit="closed"
            variants={drawerVariants}
            transition={
              shouldReduceMotion
                ? { duration: 0.05 }
                : { type: 'spring', damping: 28, stiffness: 240 }
            }
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-mist flex items-center justify-between">
              <h2 className="text-sm font-bold font-sans uppercase tracking-wider text-ink">
                {title}
              </h2>
              <button
                onClick={onClose}
                className="p-1 rounded-[2px] text-ink/70 hover:text-ink focus-ring hover:bg-mist transition-colors"
                aria-label="Close panel"
              >
                <IoCloseOutline className="w-6 h-6" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-grow overflow-y-auto">
              {children}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default Drawer;
