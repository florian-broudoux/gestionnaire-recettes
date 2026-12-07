import RecipeCard from './RecipeCard';
import styles from './RecipeList.module.css';

function RecipeList({ recettes }) {
    if (recettes.length === 0) {
        return (
            <p className={styles.empty}>
                Aucune recette pour l'instant. Ajoutez votre première recette !
            </p>
        );
    }
    return (
        <section>
            <h2 className={styles.title}>Mes recettes</h2>
            <div className={styles.grid}>
                {recettes.map((recette) => (
                    <RecipeCard key={recette.id} recette={recette} />
                ))}
            </div>
        </section>
    );
}

export default RecipeList;
