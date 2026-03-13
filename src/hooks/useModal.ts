import { useEffect, useRef, useState } from 'react';

export const useModal = () => {
   const modalRef = useRef<HTMLDivElement>(null);
   const [isOpen, setIsOpen] = useState(false);

   const openModal = () => setIsOpen(true);
   const closeModal = () => setIsOpen(false);
   const toggleModal = () => setIsOpen((currentValue) => !currentValue);

   useEffect(() => {
      if (!isOpen) return;

      const handleClickOutside = (event: MouseEvent) => {
         if (modalRef.current && !modalRef.current.contains(event.target as Node)) {
            closeModal();
         }
      };

      document.addEventListener('mousedown', handleClickOutside);
      return () => document.removeEventListener('mousedown', handleClickOutside);
   }, [isOpen]);

   return {
      modalRef,
      isOpen,
      openModal,
      closeModal,
      toggleModal,
   };
};
