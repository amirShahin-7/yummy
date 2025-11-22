const rowData = document.querySelector("#rowData");
const searchBtn = document.querySelector("#searchBtn");
const ingredientsBtn = document.querySelector("#ingredientsBtn");
const searchInputs = document.querySelector("#searchInputs");
const nameMeal = document.querySelector("#nameMeal");
const letterMeal = document.querySelector("#letterMeal");
const categoriesBtn = document.querySelector("#categoriesBtn");
const areaBtn = document.querySelector("#areaBtn");
const contactForm = document.querySelector("#contactUsForm");
const loadingScreen = document.querySelector("#loadingScreen");

// * API Calls
const baseURL = "https://www.themealdb.com/api/json/v1/1/";
getMeals(handleLoader());

async function getMeals(meal) {
  try {
    let res = await fetch(`${baseURL}search.php?s=${meal || ""}`);
    let data = await res.json();
    if (data.meals === null) {
      rowData.innerHTML = `<p class="text-center alert alert-danger fs-3">No data Found</p>`;
      return;
    } else {
      displayMeals(data.meals);
    }
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getMealsByLetter(meal) {
  handleLoader();
  try {
    let res = await fetch(`${baseURL}search.php?f=${meal}`);
    let data = await res.json();
    let meals = await data.meals;
    if (meals === "no data found" || meals === null) {
      rowData.innerHTML = `<p class="text-center alert alert-danger fs-3">no data found</p>`;
      return;
    } else {
      displayMeals(meals.slice(0, 20));
    }
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getMealDetails(mealId) {
  handleLoader();
  try {
    let res = await fetch(`${baseURL}lookup.php?i=${mealId}`);
    let data = await res.json();
    displayMealDetails(data.meals);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getAllCategories() {
  try {
    let res = await fetch(`${baseURL}categories.php`);
    let data = await res.json();
    let categories = data.categories;
    displayCategories(categories);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getMealsByCategory(categoryName) {
  handleLoader();
  try {
    let res = await fetch(`${baseURL}filter.php?c=${categoryName}`);
    let data = await res.json();
    let meals = data.meals.slice(0, 20);
    displayMeals(meals);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getAreaName() {
  try {
    let res = await fetch(`${baseURL}list.php?a=list`);
    let data = await res.json();
    let finalRes = await data.meals;
    displayAreaNames(finalRes);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getMealByArea(areaName) {
  handleLoader();
  try {
    let res = await fetch(`${baseURL}filter.php?a=${areaName}`);
    let data = await res.json();
    let finalRes = await data.meals.slice(0, 20);
    displayMeals(finalRes);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getAllIngredients() {
  try {
    let res = await fetch(`${baseURL}list.php?i=list`);
    let data = await res.json();
    let finalRes = await data.meals.slice(0, 20);
    displayIngredients(finalRes);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}
async function getMealsByIngredient(ingName) {
  handleLoader();
  try {
    let res = await fetch(`${baseURL}filter.php?i=${ingName}`);
    let data = await res.json();
    let finalRes = await data.meals.slice(0, 20);
    displayMeals(finalRes);
  } catch (error) {
    console.log(error);
  } finally {
    hideLoader();
  }
}

// & display Data

function displayMeals(meals) {
  mealBox = "";
  for (let i = 0; i < meals.length; i++) {
    const meal = meals[i];
    mealBox += `
              <div onclick="getMealDetails(${meal.idMeal})" id="${meal.idMeal}" class="col-md-6 col-lg-4 col-xl-3" role="button">
              <div class="inner position-relative overflow-hidden rounded-3">
                <div class="img">
                  <img
                    src="${meal.strMealThumb}"
                    alt="${meal.idMeal}"
                    class="w-100 d-block"
                  />
                  <div
                    class="layer-img w-100 h-100 position-absolute d-flex align-items-center"
                  >
                    <h4 class="text-black ps-2">${meal.strMeal}</h4>
                  </div>
                </div>
              </div>
            </div>
    `;
  }
  rowData.innerHTML = mealBox;
}
function displayMealDetails(meals) {
  mealDetailsBox = "";
  for (let i = 0; i < meals.length; i++) {
    const meal = meals[i];

    let ingredientsList = "";
    for (let j = 1; j <= 20; j++) {
      const ingredient = meal[`strIngredient${j}`];
      const measure = meal[`strMeasure${j}`];

      if (ingredient && ingredient.trim() !== "") {
        ingredientsList += `
          <li class="badge bg-info-subtle badge-text p-2">
            <span>${measure || ""}</span> <span>${ingredient}</span>
          </li>
        `;
      }
    }
    let tagsList = "";
    if (meal.strTags) {
      const tags = meal.strTags.split(",");
      tags.forEach((tag) => {
        if (tag.trim() !== "") {
          tagsList += `
            <li class="badge bg-danger-subtle text-danger p-2">
              <span>${tag.trim()}</span>
            </li>
          `;
        }
      });
    }

    mealDetailsBox += `
      <div class="col-lg-4">
        <div class="img">
          <img src="${meal.strMealThumb}" alt="${
      meal.strMeal
    }" class="w-100 d-block rounded-3">
        </div>
        <h2 class="fw-bold mt-2 fs-3">${meal.strMeal}</h2>
      </div>
      <div class="col-lg-7">
        <h2>Instructions</h2>
        <p>${meal.strInstructions}</p>
        <h3 class="fw-bold">Area : <span>${meal.strArea}</span></h3>
        <h3 class="fw-bold">Category : <span>${meal.strCategory}</span></h3>
        <h3 class="fw-bold">Recipes :</h3>
        <ul class="d-flex flex-wrap gap-3 py-2">
          ${ingredientsList}
        </ul>
        <h3 class="my-3 fw-bold">Tags :</h3>
        <ul class="d-flex flex-wrap gap-3 py-2">
          ${tagsList || '<li class="text-danger">No tags available</li>'}
        </ul>
        <div class="d-flex flex-wrap py-3">
          ${
            meal.strSource
              ? `<button onclick="window.open('${meal.strSource}')" class="btn btn-success me-2">Source</button>`
              : ""
          }
          ${
            meal.strYoutube
              ? `<button onclick="window.open('${meal.strYoutube}')" class="btn btn-danger">Youtube</button>`
              : ""
          }
        </div>
      </div>
      <div class="col-lg-1">
        <button onclick="getMeals()" class="btn btn-primary">Close</button>
      </div>
    `;
  }
  rowData.innerHTML = mealDetailsBox;
}
function displayAreaNames(areaName) {
  areaBox = "";
  for (let i = 0; i < areaName.length; i++) {
    const meal = areaName[i];
    let name = meal.strArea;
    areaBox += `
              <div onclick="getMealByArea('${name}')" class="col-md-6 col-lg-4 col-xl-3" role="button">
              <div class="inner d-flex flex-column align-items-center gap-2">
                <div class="icon">
                  <i class="fa-solid fa-house-laptop fa-4x"></i>
                </div>
                  <h4 class="ps-2">${name}</h4>
              </div>
            </div>
    `;
  }
  rowData.innerHTML = areaBox;
}
function displayIngredients(ingredients) {
  ingBox = "";
  for (let i = 0; i < ingredients.length; i++) {
    const ingredient = ingredients[i];
    let ingredientName = ingredient.strIngredient.toLowerCase();
    ingBox += `
    <div class="col-md-6 col-lg-4 col-xl-3" role="button"  onclick="getMealsByIngredient('${ingredientName}')">
    <div class="inner-i position-relative overflow-hidden rounded-3">
    <div class="img">
      <img src="${ingredient.strThumb}" alt="${
      ingredient.strIngredient
    }" class="w-100 d-block">
    </div>
        <h4 class="ps-2">${ingredient.strIngredient}</h4>
        <p>${ingredient.strDescription.slice(0, 100)}...</p>
      </div>
    </div>
    `;
  }
  rowData.innerHTML = ingBox;
}
function displayCategories(categories) {
  categoryBox = "";
  for (let i = 0; i < categories.length; i++) {
    const category = categories[i];
    let categoryName = category.strCategory;
    let categoryDescription = category.strCategoryDescription;

    categoryBox += `
    <div class="col-md-6 col-lg-4 col-xl-3" role="button" onclick="getMealsByCategory('${categoryName}')">
      <div class="inner position-relative overflow-hidden rounded-3">
        <div class="img">
          <img src="${category.strCategoryThumb}" 
               alt="${categoryName}" 
               class="w-100 d-block">
          <div class="layer-img w-100 h-100 position-absolute d-flex flex-column align-items-center">
            <h4 class="text-black fw-bold mb-2">${categoryName}</h4>
            <p class="text-dark m-0 fs-5 px-2">${categoryDescription.slice(
              0,
              150
            )}...</p>
          </div>
        </div>
      </div>
    </div>
    `;
  }
  rowData.innerHTML = categoryBox;
}
function handleLoader() {
  loadingScreen.classList.replace("d-none", "d-flex");
}
function hideLoader() {
  loadingScreen.classList.replace("d-flex", "d-none");
}
// ^ Events
searchBtn.addEventListener("click", () => {
  searchInputs.classList.replace("d-none", "d-flex");
  contactForm.classList.replace("d-block", "d-none");
  rowData.innerHTML = "";
});

nameMeal.addEventListener("input", () => {
  handleLoader();
  getMeals(nameMeal.value);
  setTimeout(() => {
    nameMeal.value = "";
  }, 7000);
});

letterMeal.addEventListener("input", () => {
  handleLoader();
  getMealsByLetter(letterMeal.value);
  setTimeout(() => {
    letterMeal.value = "";
  }, 1000);
});

areaBtn.addEventListener("click", () => {
  contactForm.classList.replace("d-block", "d-none");
  handleLoader();
  getAreaName();
});

categoriesBtn.addEventListener("click", () => {
  contactForm.classList.replace("d-block", "d-none");
  handleLoader();
  getAllCategories();
});

ingredientsBtn.addEventListener("click", () => {
  contactForm.classList.replace("d-block", "d-none");
  handleLoader();
  getAllIngredients();
});
