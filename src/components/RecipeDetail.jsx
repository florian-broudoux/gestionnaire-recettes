import styles from './RecipeDetail.module.css';

function RecipeDetail({ recipe, onBack }) {
    return (
        <div className={styles.detail}>
            <button className={styles.backButton} onClick={onBack}>
                Retour à la liste
            </button>

            <h2 className={styles.title}>{recipe.name}</h2>

            <p className={styles.info}>Catégorie : {recipe.category}</p>
            <p className={styles.info}>Temps : {recipe.time} minutes</p>

            <h3 className={styles.sectionTitle}>Ingrédients</h3>
            <ul className={styles.list}>
                {recipe.ingredients.map((ingredient, index) => (
                    <li key={index}>{ingredient}</li>
                ))}
            </ul>

            <h3 className={styles.sectionTitle}>Étapes</h3>
            <ol className={styles.list}>
                {recipe.steps.map((step, index) => (
                    <li key={index}>{step}</li>
                ))}
            </ol>
        </div>
    );
}

export default RecipeDetail;
