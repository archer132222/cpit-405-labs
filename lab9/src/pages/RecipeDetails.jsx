import { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";

function RecipeDetails() {
    const { id } = useParams();
    const [recipe, setRecipe] = useState(null);

    const API_KEY = import.meta.env.VITE_SPOONACULAR_API_KEY;

    useEffect(() => {
        async function fetchRecipe() {
            const response = await fetch(
                `https://api.spoonacular.com/recipes/${id}/information?apiKey=${API_KEY}`
            );

            const data = await response.json();
            setRecipe(data);
        }

        fetchRecipe();
    }, [id]);

    if (!recipe) {
        return <p>Loading recipe...</p>;
    }

    return (
        <div className="recipe-details">
            <Link to="/">Back to Search</Link>

            <h1>{recipe.title}</h1>

            <img src={recipe.image} alt={recipe.title} />

            <p>Ready in: {recipe.readyInMinutes} minutes</p>
            <p>Servings: {recipe.servings}</p>

            <h2>Ingredients</h2>

            <ul>
                {recipe.extendedIngredients?.map((ingredient, index) => (
                    <li key={index}>{ingredient.original}</li>
                ))}
            </ul>

            <h2>Instructions</h2>

            {recipe.analyzedInstructions?.map((instruction, index) => (
                <ol key={index}>
                    {instruction.steps.map((step) => (
                        <li key={step.number}>{step.step}</li>
                    ))}
                </ol>
            ))}
        </div>
    );
}

export default RecipeDetails;