import styles from './RecipeCard.module.css';

function RecipeCard({ recette }) {
    const { name, category, time, ingredients } = recette;

    return (
        <article className={styles.card}>
            <p className={styles.category}>
                {category} - {time} minutes
            </p>
            <h3 className={styles.title}>{name}</h3>
            <p className={styles.ingredients}>
                {ingredients.length} ingrédient{ingredients.length > 1 ? 's' : ''}
            </p>
        </article>
    );
}

export default RecipeCard;
