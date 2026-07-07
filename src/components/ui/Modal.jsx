import { motion, AnimatePresence } from 'framer-motion';
import Button from './Button';

export default function Modal({ open, onClose, title, description, confirmLabel = 'Confirm', onConfirm, loading }) {
  return (
    <AnimatePresence>
      {open && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 10 }}
            className="relative card p-6 w-full max-w-md z-10"
          >
            <h2 className="text-lg font-bold mb-2">{title}</h2>
            {description && <p className="text-sm text-slate-500 dark:text-slate-400 mb-6">{description}</p>}
            <div className="flex gap-3 justify-end">
              <Button variant="secondary" onClick={onClose}>Cancel</Button>
              <Button variant="danger" onClick={onConfirm} loading={loading}>{confirmLabel}</Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
