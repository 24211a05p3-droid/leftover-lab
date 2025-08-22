const fs = require('fs');
const path = require('path');
const https = require('https');

const OUTPUT_PATH = path.join(__dirname, 'recipes.json');
const NUM_RECIPES = 5;
const API_URL = 'https://www.themealdb.com/api/json/v1/1/random.php';

function fetchRecipe() {
  return new Promise((resolve, reject) => {
    https.get(API_URL, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          if (json.meals && json.meals.length > 0) {
            const meal = json.meals[0];
            // Extract ingredients
            const ingredients = [];
            for (let i = 1; i <= 20; i++) {
              const ingredient = meal[`strIngredient${i}`];
              const measure = meal[`strMeasure${i}`];
              if (ingredient && ingredient.trim()) {
                ingredients.push({
                  ingredient: ingredient.trim(),
                  measure: measure ? measure.trim() : ''
                });
              }
            }
            resolve({
              id: meal.idMeal,
              name: meal.strMeal,
              category: meal.strCategory,
              area: meal.strArea,
              instructions: meal.strInstructions,
              image: meal.strMealThumb,
              tags: meal.strTags ? meal.strTags.split(',') : [],
              ingredients
            });
          } else {
            reject(new Error('No meal found'));
          }
        } catch (e) {
          reject(e);
        }
      });
    }).on('error', reject);
  });
}

async function fetchRecipes() {
  const recipes = [];
  const ids = new Set();
  while (recipes.length < NUM_RECIPES) {
    try {
      const recipe = await fetchRecipe();
      if (!ids.has(recipe.id)) {
        recipes.push(recipe);
        ids.add(recipe.id);
      }
    } catch (e) {
      // Ignore and try again
    }
  }
  fs.writeFileSync(OUTPUT_PATH, JSON.stringify(recipes, null, 2));
  console.log(`Saved ${recipes.length} recipes to ${OUTPUT_PATH}`);
}

fetchRecipes(); 