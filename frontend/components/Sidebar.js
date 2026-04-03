'use client';

import styles from './Sidebar.module.css';

const categories = ['Students', 'Business', 'Content', 'Tools'];

export default function Sidebar({
  credits,
  selectedCategory,
  onSelectCategory,
  onNewTask,
  onUpgrade,
}) {
  return (
    <aside className={styles.sidebar}>
      <div className={styles.logo}>
        <h2>Doro.ai</h2>
      </div>

      <button className={styles.newTaskBtn} onClick={onNewTask}>
        + New Task
      </button>

      <div className={styles.categories}>
        <h3>Categories</h3>
        {categories.map((category) => (
          <button
            key={category}
            className={`${styles.categoryBtn} ${
              selectedCategory === category ? styles.active : ''
            }`}
            onClick={() => onSelectCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className={styles.credits}>
        <div className={styles.creditsLabel}>Credits</div>
        <div className={styles.creditsValue}>{credits}</div>
        <button className={styles.upgradeBtn} onClick={onUpgrade}>
          Upgrade to Premium
        </button>
      </div>
    </aside>
  );
}
