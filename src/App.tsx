import { ChipList } from './components/ChipList/ChipList';
import { chipItems } from './data';
import styles from './App.module.css';

function App() {
   return (
      <main className={styles.page}>
         <div className={styles.content}>
            <ChipList allItems={chipItems} />
         </div>
      </main>
   );
}

export default App;
