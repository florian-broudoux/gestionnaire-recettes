import { useState } from 'react';
import styles from './RecipeForm.module.css';

const CATEGORIES = ['Entrée', 'Plat', 'Dessert', 'Boisson'];

function RecipeForm({ onAdd }) {
    const [isOpen, setIsOpen] = useState(false);

    const [name, setName] = useState('');
    const [time, setTime] = useState('');
    const [category, setCategory] = useState(CATEGORIES[0]);
    const [ingredients, setIngredients] = useState('');
    const [steps, setSteps] = useState('');
    const [error, setError] = useState('');

    const handleSubmit = (event) => {
        event.preventDefault();

        const recipeTime = Number.parseInt(time, 10);

        if (
            name.trim() === '' ||
            ingredients.trim() === '' ||
            steps.trim() === '' ||
            !time ||
            Number.isNaN(recipeTime) ||
            recipeTime <= 0
        ) {
            setError('Veuillez remplir tous les champs avec des valeurs valides.');
            return;
        }

        const newRecipe = {
            name: name.trim(),
            category: category,
            time: recipeTime,
            ingredients: ingredients.split(',').map((item) => item.trim()),
            steps: steps
                .split('\n')
                .map((step) => step.trim())
                .filter((step) => step !== ''),
        };

        onAdd(newRecipe);

        setName('');
        setTime('');
        setCategory(CATEGORIES[0]);
        setIngredients('');
        setSteps('');
        setError('');
        setIsOpen(false);
    };

    return (
        <div className={styles.container}>
            <button
                type="button"
                className={styles.toggleButton}
                onClick={() => setIsOpen(!isOpen)}
                aria-expanded={isOpen}
            >
                {isOpen ? 'Fermer le formulaire' : 'Ajouter une recette'}
            </button>

            {isOpen && (
                <form className={styles.form} onSubmit={handleSubmit} noValidate>
                    <p className={styles.ajout}>Ajouter une recette</p>

                    <label htmlFor="recipe-name">Nom de la recette</label>
                    <input
                        id="recipe-name"
                        type="text"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                    />

                    <label htmlFor="recipe-category">Catégorie</label>
                    <select
                        id="recipe-category"
                        value={category}
                        onChange={(event) => setCategory(event.target.value)}
                    >
                        {CATEGORIES.map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>

                    <label htmlFor="recipe-time">Temps de préparation (minutes)</label>
                    <input
                        id="recipe-time"
                        type="number"
                        min="1"
                        value={time}
                        onChange={(event) => setTime(event.target.value)}
                    />

                    <label htmlFor="recipe-ingredients">
                        Ingrédients (séparés par des virgules)
                    </label>
                    <textarea
                        id="recipe-ingredients"
                        value={ingredients}
                        onChange={(event) => setIngredients(event.target.value)}
                    />

                    <label htmlFor="recipe-steps">Étapes (une étape par ligne)</label>
                    <textarea
                        id="recipe-steps"
                        value={steps}
                        onChange={(event) => setSteps(event.target.value)}
                    />

                    {error && <p role="alert">{error}</p>}

                    <button type="submit">Ajouter la recette</button>
                </form>
            )}
        </div>
    );
}

export default RecipeForm;
