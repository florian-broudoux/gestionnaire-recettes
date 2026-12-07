import styles from './FilterBar.module.css';

function FilterBar({ categories, activeCategory, onCategoryChange, total, visible }) {
    return (
        <div className={styles.filterBar}>
            {categories.map((category) => (
                <button
                    key={category}
                    className={styles.filterButton}
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={activeCategory === category}
                >
                    {category}
                </button>
            ))}

            <p className={styles.counter}>
                {total} recette{total > 1 ? 's' : ''} disponible{total > 1 ? 's' : ''} - {visible}{' '}
                affichée{visible > 1 ? 's' : ''}
            </p>
        </div>
    );
}

export default FilterBar;
