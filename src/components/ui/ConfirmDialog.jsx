import { useState, useCallback, createContext, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { HiOutlineExclamationTriangle, HiOutlineXMark } from 'react-icons/hi2';
import './ConfirmDialog.css';

const ConfirmContext = createContext();

export function ConfirmProvider({ children }) {
  const [dialog, setDialog] = useState(null);

  const confirm = useCallback((message, options = {}) => {
    return new Promise((resolve) => {
      setDialog({
        message,
        title: options.title || 'Confirm',
        confirmText: options.confirmText || 'Delete',
        cancelText: options.cancelText || 'Cancel',
        type: options.type || 'danger', // 'danger' | 'warning' | 'info'
        resolve,
      });
    });
  }, []);

  const handleConfirm = () => {
    dialog?.resolve(true);
    setDialog(null);
  };

  const handleCancel = () => {
    dialog?.resolve(false);
    setDialog(null);
  };

  return (
    <ConfirmContext.Provider value={{ confirm }}>
      {children}
      <AnimatePresence>
        {dialog && (
          <motion.div
            className="confirm-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={handleCancel}
          >
            <motion.div
              className={`confirm-dialog confirm-${dialog.type}`}
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button className="confirm-close" onClick={handleCancel}>
                <HiOutlineXMark />
              </button>

              <div className="confirm-icon-wrapper">
                <HiOutlineExclamationTriangle />
              </div>

              <h3 className="confirm-title">{dialog.title}</h3>
              <p className="confirm-message">{dialog.message}</p>

              <div className="confirm-actions">
                <button className="confirm-btn confirm-btn-cancel" onClick={handleCancel}>
                  {dialog.cancelText}
                </button>
                <button className="confirm-btn confirm-btn-confirm" onClick={handleConfirm}>
                  {dialog.confirmText}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </ConfirmContext.Provider>
  );
}

export function useConfirm() {
  const context = useContext(ConfirmContext);
  if (!context) throw new Error('useConfirm must be used within ConfirmProvider');
  return context.confirm;
}
