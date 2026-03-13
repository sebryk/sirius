import type { ReactNode, MouseEvent } from 'react';

export interface ChipProps {
   selected?: boolean;
   children?: ReactNode;
   className?: string;
   onClick?: (event: MouseEvent<HTMLButtonElement>) => void;
   onMouseDown?: (event: MouseEvent<HTMLButtonElement>) => void;
}
