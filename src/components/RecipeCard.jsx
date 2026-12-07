import styles from './RecipeCard.module.css';

function RecipeCard({ recette, onDelete }) {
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
            <button
                type="button"
                className={styles.deleteButton}
                onClick={() => onDelete(id)}
                aria-label={`Supprimer la recette « ${name} »`}
            >
                X
            </button>
        </article>
    );
}

export default RecipeCard;
