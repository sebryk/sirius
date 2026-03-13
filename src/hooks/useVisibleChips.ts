import { useCallback, useEffect, useLayoutEffect, useRef, useState, type RefCallback } from 'react';
import type { ChipListItem } from '../components/ChipList/types';

const getContainerGap = (element: HTMLElement): number => {
   const { gap } = getComputedStyle(element);
   return parseFloat(gap) || 0;
};

export const areItemWidthsEqual = (prevItemsWidth: number[], newItemsWidth: number[]) => {
   if (prevItemsWidth.length !== newItemsWidth.length) return false;
   return prevItemsWidth.every((value, index) => value === newItemsWidth[index]);
};

export const getVisibleItemsCount = (widths: number[], availableWidth: number, overflowWidth: number, gap: number) => {
   let visibleCount = 0;
   let usedWidth = 0;

   for (let i = 0; i < widths.length; i++) {
      const gapBefore = visibleCount > 0 ? gap : 0;
      const isLast = i === widths.length - 1;
      const withOverflow = usedWidth + gapBefore + widths[i] + (isLast ? 0 : gap + overflowWidth);

      if (withOverflow > availableWidth) break;

      usedWidth += gapBefore + widths[i];
      visibleCount++;
   }

   return visibleCount;
};

export const useVisibleChips = ({ allItems }: { allItems: ChipListItem[] }) => {
   const rowRef = useRef<HTMLDivElement>(null);
   const computationRefs = useRef(new Map<string, HTMLButtonElement>());
   const compMoreChipRef = useRef<HTMLButtonElement>(null);

   const [gap, setGap] = useState(0);
   const [containerWidth, setContainerWidth] = useState(0);
   const [itemWidths, setItemWidths] = useState<number[]>([]);
   const [compMoreChipWidth, setCompMoreChipWidth] = useState(0);

   useLayoutEffect(() => {
      if (rowRef.current) {
         setGap(getContainerGap(rowRef.current));
      }

      const newItemWidths = allItems.map((item) => computationRefs.current.get(item.id)?.offsetWidth ?? 0);
      const newCompMoreChipWidth = compMoreChipRef.current?.offsetWidth ?? 0;

      setItemWidths((prevItemWidths) =>
         areItemWidthsEqual(prevItemWidths, newItemWidths) ? prevItemWidths : newItemWidths,
      );
      setCompMoreChipWidth((prevCompMoreChipWidth) =>
         prevCompMoreChipWidth === newCompMoreChipWidth ? prevCompMoreChipWidth : newCompMoreChipWidth,
      );
   }, [allItems]);

   useEffect(() => {
      const element = rowRef.current;
      if (!element) return;

      const observer = new ResizeObserver(([entry]) => {
         if (!entry) return;
         setContainerWidth((prevContainerWidth) => {
            const newContainerWidth = entry.contentRect.width;
            return Math.abs(prevContainerWidth - newContainerWidth) < 0.5 ? prevContainerWidth : newContainerWidth;
         });
      });

      observer.observe(element);
      setContainerWidth(element.getBoundingClientRect().width);

      return () => observer.disconnect();
   }, []);

   const hasComputations = itemWidths.length === allItems.length && compMoreChipWidth > 0;
   const isReady = allItems.length === 0 || (containerWidth > 0 && hasComputations);
   const visibleItemsCount = isReady
      ? getVisibleItemsCount(itemWidths, containerWidth, compMoreChipWidth, gap)
      : allItems.length;
   const visibleItems = allItems.slice(0, visibleItemsCount);
   const hiddenItems = allItems.slice(visibleItemsCount);

   const setComputationRef = useCallback(
      (id: string): RefCallback<HTMLButtonElement> =>
         (node) => {
            if (node) computationRefs.current.set(id, node);
            else computationRefs.current.delete(id);
         },
      [],
   );

   return {
      rowRef,
      compMoreChipRef,
      setComputationRef,
      isReady,
      visibleItems,
      hiddenItems,
   };
};
