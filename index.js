import { recipes } from './recipes.js';

function random(num) {
        return Math.floor(Math.random() * num);
    }

    function getRandomRecipe() {
            return recipes[random(recipes.length)];
        }

        function ratingTemplate(rating) {
                let stars = "";
                let fullStars = Math.round(rating);

                for (let i = 1; i <= 5; i++) {
                        stars += i <= fullStars ? "⭐" : "☆";
                    }

                    return stars;
                }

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

                renderRecipes([getRandomRecipe()]);

                const searchForm = document.querySelector(".search");

                searchForm.addEventListener("submit", function(event) {
                    event.preventDefault();

                    const searchInput = document.querySelector("#search");
                    const query = searchInput.value;

                    filterRecipes(query);
            });