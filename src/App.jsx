import styles from './App.module.css';
import Header from './components/Header';
import RecipeList from './components/RecipeList';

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

function App() {
    return (
        <div className={styles.app}>
            <Header title="Gestionnaire de recettes" />
            <main className={styles.main}>
                <RecipeList recettes={INITIAL_RECIPES} />
            </main>
        </div>
    );
}

export default App;
