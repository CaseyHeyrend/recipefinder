// All recipes are stored in the recipes.js file. This file contains an array of recipe objects, each with properties such as name, description, tags, //
// image, and recipeIngredient. The index.js file imports this array and provides functionality to display a random recipe on page load, filter recipes
// based on user input, and render the filtered recipes in the HTML.
import { recipes } from './recipes.js';

function random(num) {
        return Math.floor(Math.random() * num);
    }

    function getRandomRecipe() {
            return recipes[random(recipes.length)];
        }
        // Rating
        function ratingTemplate(rating) {
                let stars = "";
                let fullStars = Math.round(rating);

                for (let i = 1; i <= 5; i++) {
                        stars += i <= fullStars ? "⭐" : "☆";
                    }

                    return stars;
                }
                // It is used to generate the HTML structure for a single recipe card, including the recipe's image, name, description, ingredients, and tags. The function takes a recipe object as an argument and returns a string of HTML that represents the recipe card.
                function recipeTemplate(recipe) {
                        let tags = "";

                        recipe.tags.forEach(function(tag) {
                        tags += `<span class="tag">${tag}</span> `;
                    });

                    return `
                    <article class="recipe-card">
                        <img src="${recipe.image}" alt="${recipe.name}">

                        <div class="recipe-info">
                        <p>${tags}</p>

                        <h2>${recipe.name}</h2>
                            <p class="description">
                                ${recipe.description}
                            </p>
                            <p class="recipeIngredient">
                            ${recipe.recipeIngredient.map(ingredient => `<li>${ingredient}</li>`).join('')}
                            </p>
                        </div>
                    </article>
                    `;
                }

                function renderRecipes(recipeList) {
                        const container = document.querySelector(".recipe-container");

                        container.innerHTML = "";

                        recipeList.forEach(function(recipe) {
                            container.innerHTML += recipeTemplate(recipe);
                    });
                }
                // The filter system where is used to filter the recipes based on the user's search query. The filterRecipes function takes a query string as an argument,
                //converts it to lowercase, and filters the recipes array based on whether the recipe's name, description, or tags include the query string. The filtered
                // recipes are then sorted alphabetically by name and rendered in the HTML using the renderRecipes function.
                function filterRecipes(query) {
                        query = query.toLowerCase();

                        const filteredRecipes = recipes.filter(function(recipe) {
                            return (
                                recipe.name.toLowerCase().includes(query) ||
                                recipe.description.toLowerCase().includes(query) ||
                                recipe.tags.some(tag => tag.toLowerCase().includes(query))
                            );
                    });

                    filteredRecipes.sort(function(a, b) {
                        if (a.name < b.name) {
                                return -1;
                            } else if (a.name > b.name) {
                                return 1;
                            } else {
                                return 0;
                            }
                    });

                    renderRecipes(filteredRecipes);
                }
                // On page load, a random recipe is displayed by calling the getRandomRecipe function and passing the result to the renderRecipes function. The search //
                // form is also set up to listen for the submit event, preventing the default form submission behavior and calling the filterRecipes function with the
                // user's search query.
                renderRecipes([getRandomRecipe()]);

                const searchForm = document.querySelector(".search");

                searchForm.addEventListener("submit", function(event) {
                    event.preventDefault();

                    const searchInput = document.querySelector("#search");
                    const query = searchInput.value;

                    filterRecipes(query);
            });
            // Dark Mode
            function darkMode() {

                    const button = document.querySelector("#darkMode");

                    if (!button) return;

                        button.addEventListener("click", () => {

                            document.body.classList.toggle("dark-mode");

                            if (document.body.classList.contains("dark-mode")) {

                                    button.textContent = "☀️";

                                } else {

                                    button.textContent = "🌙";

                                }

                        });
                    }
                    darkMode();