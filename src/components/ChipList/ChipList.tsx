import { useState } from 'react';
import { useModal } from '../../hooks/useModal';
import { useVisibleChips } from '../../hooks/useVisibleChips';
import { Chip } from '../Chip/Chip';
import { Modal } from '../Modal/Modal';
import styles from './ChipList.module.css';
import type { ChipListProps } from './types';

const dots = '...';

export const ChipList = ({ allItems }: ChipListProps) => {
   const [selectedId, setSelectedId] = useState<string | null>(null);
   const { isOpen, toggleModal, modalRef } = useModal();
   const { hiddenItems, isReady, compMoreChipRef, rowRef, setComputationRef, visibleItems } = useVisibleChips({
      allItems,
   });

   const displayedItems = isReady ? visibleItems : allItems;

   const handleSelect = (id: string) => {
      setSelectedId((prev) => (prev === id ? null : id));
   };

   return (
      <div className={styles.wrapper}>
         <div className={styles.computation}>
            {allItems.map((item) => (
               <Chip key={item.id} ref={setComputationRef(item.id)}>
                  {item.label}
               </Chip>
            ))}

            <Chip ref={compMoreChipRef} className={styles.computation_more_chip}>
               {dots}
            </Chip>
         </div>

         <div ref={rowRef} className={`${styles.row} ${isReady ? '' : styles.row_hidden}`}>
            {displayedItems.map((item) => (
               <Chip key={item.id} onClick={() => handleSelect(item.id)} selected={selectedId === item.id}>
                  {item.label}
               </Chip>
            ))}

            {hiddenItems.length > 0 ? (
               <Chip className={styles.trigger} onClick={toggleModal} onMouseDown={(e) => e.stopPropagation()}>
                  {dots}
               </Chip>
            ) : null}
         </div>

         {hiddenItems.length > 0 && (
            <Modal ref={modalRef} isOpen={isOpen}>
               {hiddenItems.map((item) => (
                  <Chip key={item.id} onClick={() => handleSelect(item.id)} selected={selectedId === item.id}>
                     {item.label}
                  </Chip>
               ))}
            </Modal>
         )}
      </div>
   );
};
