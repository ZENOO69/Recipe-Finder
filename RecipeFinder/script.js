// Local Database of Recipes
const recipes = [
    {
        id: 1,
        name: "Classic Pepperoni Pizza",
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=600&q=80",
        time: "30 mins",
        calories: "290 kcal",
        ingredients: [
            "1 Pre-made Pizza Crust",
            "1/2 cup Tomato Sauce",
            "1.5 cups Shredded Mozzarella Cheese",
            "100g Pepperoni Slices",
            "1 tsp Dried Oregano"
        ],
        instructions: [
            "Preheat your oven to 450°F (230°C).",
            "Spread the tomato sauce evenly over the pizza crust.",
            "Sprinkle the mozzarella cheese generously over the sauce.",
            "Arrange pepperoni slices on top and dust with oregano.",
            "Bake for 12-15 minutes until the crust is golden and cheese is bubbly."
        ]
    },
    {
        id: 2,
        name: "Juicy Beef Burger",
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=600&q=80",
        time: "20 mins",
        calories: "550 kcal",
        ingredients: [
            "200g Ground Beef Patty",
            "1 Hamburger Bun",
            "1 Cheddar Cheese Slice",
            "Lettuce, Tomato, and Onion slices",
            "1 tbsp Burger Sauce (Mayo + Ketchup)"
        ],
        instructions: [
            "Heat a grill pan or skillet over medium-high heat.",
            "Season the beef patty with salt and pepper, then sear for 4 mins each side.",
            "Place cheese on the patty during the last minute of cooking to melt.",
            "Toast the burger buns lightly.",
            "Assemble the burger with sauce, lettuce, tomato, onions, and the cheesy patty."
        ]
    },
    {
        id: 3,
        name: "Creamy Tomato Pasta",
        image: "https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=600&q=80",
        time: "25 mins",
        calories: "420 kcal",
        ingredients: [
            "200g Penne Pasta",
            "1 cup Marinara Sauce",
            "1/4 cup Heavy Cream",
            "2 cloves Garlic (minced)",
            "Fresh Basil & Parmesan for topping"
        ],
        instructions: [
            "Boil pasta in salted water according to package instructions, then drain.",
            "In a pan, sauté minced garlic in olive oil for 1 minute.",
            "Add marinara sauce and let it simmer for 5 minutes.",
            "Stir in the heavy cream to create a smooth, pink sauce.",
            "Toss the pasta into the sauce, garnish with fresh basil and parmesan, and serve."
        ]
    },
    {
        id: 4,
        name: "Fresh Caesar Salad",
        image: "https://images.unsplash.com/photo-1550304943-4f24f54ddde9?auto=format&fit=crop&w=600&q=80",
        time: "10 mins",
        calories: "180 kcal",
        ingredients: [
            "1 head of Romaine Lettuce (chopped)",
            "1/2 cup Croutons",
            "1/4 cup Grated Parmesan Cheese",
            "3 tbsp Caesar Dressing",
            "Black Pepper to taste"
        ],
        instructions: [
            "Wash and thoroughly dry the chopped romaine lettuce.",
            "Place the lettuce in a large mixing bowl.",
            "Add croutons and grated parmesan cheese.",
            "Drizzle Caesar dressing over the mix and toss gently until well coated.",
            "Finish with a sprinkle of freshly cracked black pepper."
        ]
    }
];

// DOM Elements
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const recipeContainer = document.getElementById('recipeContainer');
const recipeModal = document.getElementById('recipeModal');
const modalBody = document.getElementById('modalBody');
const closeBtn = document.querySelector('.close-btn');

// Initial display: show all recipes
displayRecipes(recipes);

// Search Button Event Listener
searchBtn.addEventListener('click', performSearch);

// Allow pressing 'Enter' key to search
searchInput.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') {
        performSearch();
    }
});

// Close Modal Event Listener
closeBtn.addEventListener('click', () => {
    recipeModal.style.display = 'none';
});

// Close Modal when clicking outside the box
window.addEventListener('click', (e) => {
    if (e.target === recipeModal) {
        recipeModal.style.display = 'none';
    }
});

// Search functionality
function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    
    const filteredRecipes = recipes.filter(recipe => 
        recipe.name.toLowerCase().includes(query) || 
        recipe.ingredients.some(ing => ing.toLowerCase().includes(query))
    );

    displayRecipes(filteredRecipes);
}

// Render recipes to the grid
function displayRecipes(recipeList) {
    recipeContainer.innerHTML = ""; // Clear existing grid

    if (recipeList.length === 0) {
        recipeContainer.innerHTML = `<div class="no-results"><h3>No recipes found matching your search. 😕</h3><p>Try searching for Pizza, Burger, Pasta, or Salad!</p></div>`;
        return;
    }

    recipeList.forEach(recipe => {
        const card = document.createElement('div');
        card.classList.add('recipe-card');
        card.innerHTML = `
            <div class="recipe-img" style="background-image: url('${recipe.image}')"></div>
            <div class="recipe-info">
                <h3>${recipe.name}</h3>
                <div class="recipe-meta">
                    <span>⏱️ ${recipe.time}</span>
                    <span>🔥 ${recipe.calories}</span>
                </div>
            </div>
        `;
        
        // Open modal on click
        card.addEventListener('click', () => openRecipeModal(recipe));
        recipeContainer.appendChild(card);
    });
}

// Open and populate Modal Details
function openRecipeModal(recipe) {
    modalBody.innerHTML = `
        <div class="modal-body">
            <h2>${recipe.name}</h2>
            <div>
                <span class="nutrition-tag">⏱️ Time: ${recipe.time}</span>
                <span class="nutrition-tag">🔥 Calories: ${recipe.calories}</span>
            </div>
            
            <h3>🥗 Ingredients:</h3>
            <ul>
                ${recipe.ingredients.map(ing => `<li>${ing}</li>`).join('')}
            </ul>

            <h3>👨‍🍳 Instructions:</h3>
            <ol>
                ${recipe.instructions.map(step => `<li>${step}</li>`).join('')}
            </ol>
        </div>
    `;
    recipeModal.style.display = 'flex';
}