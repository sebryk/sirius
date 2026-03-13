import { forwardRef } from 'react';
import styles from './Chip.module.css';
import type { ChipProps } from './types';

export const Chip = forwardRef<HTMLButtonElement, ChipProps>(
   ({ children, className, selected = false, onClick, onMouseDown }, ref) => {
      return (
         <button
            ref={ref}
            className={`${styles.chip} ${selected ? styles.selected : ''} ${className}`}
            type="button"
            onClick={onClick}
            onMouseDown={onMouseDown}
         >
            {children}
         </button>
      );
   },
);
