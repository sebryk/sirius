import type { ChipListItem } from './components/ChipList/types';

export const chipItems: ChipListItem[] = Array.from({ length: 30 }, (_, index) => ({
   id: `chip-${index + 1}`,
   label: `Чипс ${index + 1}`,
}));
