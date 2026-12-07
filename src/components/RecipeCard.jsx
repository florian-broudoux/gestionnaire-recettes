import styles from './RecipeCard.module.css';

function RecipeCard({ recette, onDelete, onSelect }) {
    const { id, name, category, time, ingredients } = recette;

    return (
        <article className={styles.card}>
            <p className={styles.category}>
                {category} - {time} minutes
            </p>
            <h3 className={styles.title}>{name}</h3>
            <p className={styles.ingredients}>
                {ingredients.length} ingrédient{ingredients.length > 1 ? 's' : ''}
            </p>
            <div className={styles.buttons}>
                <button
                    type="button"
                    className={styles.detailButton}
                    onClick={() => onSelect(id)}
                    aria-label={`Voir en détail la recette « ${name} »`}
                >
                    Voir la recette
                </button>

                <button
                    type="button"
                    className={styles.deleteButton}
                    onClick={() => onDelete(id)}
                    aria-label={`Supprimer la recette « ${name} »`}
                >
                    X
                </button>
            </div>
        </article>
    );
}

export default RecipeCard;
