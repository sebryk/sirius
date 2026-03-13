import { forwardRef } from 'react';
import styles from './Modal.module.css';
import type { ModalProps } from './types';

export const Modal = forwardRef<HTMLDivElement, ModalProps>(({ children, isOpen }, ref) => {
   if (!isOpen) return null;

   return (
      <div ref={ref} className={styles.modal}>
         {children}
      </div>
   );
});

Modal.displayName = 'Modal';
