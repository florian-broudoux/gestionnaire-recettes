import { useState } from 'react';
import styles from './App.module.css';
import Header from './components/Header';
import RecipeList from './components/RecipeList';
import FilterBar from './components/FilterBar';
import RecipeDetail from './components/RecipeDetail';
import RecipeForm from './components/RecipeForm';

const INITIAL_RECIPES = [
    {
        id: 1,
        name: 'Salade César',
        category: 'Entrée',
        time: 15,
        ingredients: ['Salade romaine', 'Parmesan', 'Croûtons'],
        steps: ['Laver la salade', 'Mélanger avec la sauce', 'Parsemer de parmesan'],
    },
    {
        id: 2,
        name: 'Spaghetti Bolognaise',
        category: 'Plat',
        time: 30,
        ingredients: ['Spaghetti', 'Viande hachée', 'Sauce tomate', 'Oignon', 'Parmesan'],
        steps: [
            'Faire cuire les spaghetti',
            'Faire revenir la viande avec l’oignon',
            'Ajouter la sauce tomate',
            'Servir avec le parmesan',
        ],
    },
    {
        id: 3,
        name: 'Fondant au chocolat',
        category: 'Dessert',
        time: 25,
        ingredients: ['Chocolat noir', 'Beurre', 'Sucre', 'Farine', 'Œufs'],
        steps: [
            'Faire fondre le chocolat et le beurre',
            'Mélanger avec le sucre, la farine et les œufs',
            'Verser dans des moules',
            'Enfourner pendant 12 minutes',
        ],
    },
    {
        id: 4,
        name: 'Smoothie à la fraise',
        category: 'Boisson',
        time: 5,
        ingredients: ['Fraises', 'Lait', 'Sucre'],
        steps: [
            'Laver et équeuter les fraises',
            'Verser les ingrédients dans un mixeur',
            'Mixer jusqu’à obtenir une texture homogène',
        ],
    },
];

const CATEGORIES = ['Toutes', 'Entrée', 'Plat', 'Dessert', 'Boisson'];

function App() {
    const [recipes, setRecipes] = useState(INITIAL_RECIPES);
    const [activeCategory, setActiveCategory] = useState('Toutes');
    const [selectedId, setSelectedId] = useState(null);

    const visiblCategory =
        activeCategory === 'Toutes'
            ? recipes
            : recipes.filter((recipe) => recipe.category === activeCategory);

    function handleDelete(id) {
        setRecipes((prevRecipes) => prevRecipes.filter((recipe) => recipe.id !== id));
    }

    function handleSelect(id) {
        setSelectedId(id);
    }

    const selectedRecipe = recipes.find((recipe) => recipe.id === selectedId);

    function handleAdd(newRecipe) {
        const recipe = {
            id: Date.now(),
            ...newRecipe,
        };

        setRecipes((prevRecipes) => [recipe, ...prevRecipes]);
    }

    return (
        <div className={styles.app}>
            <Header title="Gestionnaire de recettes" />
            <main className={styles.main}>
                {selectedRecipe ? (
                    <RecipeDetail
                        recipe={selectedRecipe}
                        onBack={() => setSelectedId(null)}
                        onDelete={handleDelete}
                    />
                ) : (
                    <>
                        <FilterBar
                            categories={CATEGORIES}
                            activeCategory={activeCategory}
                            onCategoryChange={setActiveCategory}
                            total={recipes.length}
                            visible={visiblCategory.length}
                        />
                        <RecipeForm onAdd={handleAdd} />

                        <RecipeList
                            recettes={visiblCategory}
                            onDelete={handleDelete}
                            onSelect={handleSelect}
                        />
                    </>
                )}
            </main>
        </div>
    );
}

export default App;
