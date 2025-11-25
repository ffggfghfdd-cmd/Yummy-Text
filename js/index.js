document.addEventListener('DOMContentLoaded', () => {
  const menuBtn = document.getElementById('menuBtn');
  const sideNavLinks = document.getElementById('sideNavLinks');
  const sideNavMain = document.getElementById('sideNavMain');
  menuBtn.addEventListener('click', () => {
    sideNavLinks.classList.toggle('active');
    sideNavMain.classList.toggle('active');
    menuBtn.textContent = menuBtn.textContent === '☰' ? '✖' : '☰';
  });
});
//---------------------------------------------------------------------
async function getMeals() {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=`);
  let data = await response.json();
  displayMeals(data.meals.slice(0, 20));
}
// function displayMeals(meals, targetRowld) {
//   let cartona = ``;
//   meals.forEach((meal) => {
//     cartona += `
//       <div class="col-md-3">
//         <div class="meal">
//           <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
//           <div class="meal-layer">
//             <h3 class="meal-title">${meal.strMeal}</h3>
//           </div>
//         </div>
//       </div>`;
//   });
//   const mealsRow = document.getElementById("mealsRow");
//   mealsRow.innerHTML = cartona;
//   const allMeals = mealsRow.querySelectorAll(".meal");
//   allMeals.forEach((meal, index) => {
//     setTimeout(() => {
//     }, index * 100);
//   });
// }
// getMeals();
// ***************************************************
function displayMeals(meals) {
  let cartona = ``;
  meals.forEach((meal) => {
    cartona += `
      <div class="col-md-3">
        <div class="meal" data-id="${meal.idMeal}">
          <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
          <div class="meal-layer">
            <h3 class="meal-title">${meal.strMeal}</h3>
          </div>
        </div>
      </div>`;
  });
  const mealsRow = document.getElementById("mealsRow");
  mealsRow.innerHTML = cartona;
  document.querySelectorAll(".meal").forEach((meal) => {
    meal.addEventListener("click", () => {
      let id = meal.getAttribute("data-id");
      getMealDetails(id);
    });
  });
}
async function getMealDetails(mealId) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${mealId}`);
  let data = await response.json();
  displayMealDetails(data.meals[0]);
}
function displayMealDetails(meal) {
  document.getElementById("mealsRow").style.display = "none";
  let ingredients = "";
  for (let i = 1; i <= 20; i++) {
    if (meal[`strIngredient${i}`]) {
      ingredients += `
                <li class="alert alert-info p-1 m-1">
                    ${meal[`strMeasure${i}`]} ${meal[`strIngredient${i}`]}
                </li>
            `;
    }
  }
  let tags = "";
  if (meal.strTags) {
    tags = meal.strTags.split(",").map(t =>
      ` <li class="alert alert-warning p-1 m-1">${t}</li>`
    ).join("");
  }
  document.getElementById("mealDetails").innerHTML = `
        <div class="row text-white">
            <div class="col-md-4">
                <img src="${meal.strMealThumb}" class="w-100 rounded">
                <h3 class="mt-3">${meal.strMeal}</h3>
            </div>
            <div class="col-md-8">
                <h2 class="mb-3">Instructions</h2>
                <p>${meal.strInstructions}</p>
                <h3><span class="fw-bold">Area:</span> ${meal.strArea}</h3>
                <h3><span class="fw-bold">Category:</span> ${meal.strCategory}</h3>
                <h3 class="mt-4">Recipes :</h3>
                <ul class="list-unstyled d-flex flex-wrap">
                    ${ingredients}
                </ul>
                <h3 class="mt-4">Tags :</h3>
                <ul class="list-unstyled d-flex flex-wrap">
                    ${tags}
                </ul>
                <div class="mt-4">
                    <a href="${meal.strSource}" target="_blank" class="btn btn-success me-2">Source</a>
                    <a href="${meal.strYoutube}" target="_blank" class="btn btn-danger">YouTube</a>
                </div>
            </div>
        </div>
    `;
  document.getElementById("mealDetails").style.display = "block";
}
//------------------------------------------------------------------------------------------
function showSection(sectionId) {
  console.log('Showing section',sectionId)
  const sections = ['mealsRow', 'mealDetails', 'searchSection', 'contactUsSection', 'categoriesSection', 'areaSection', 'ingredientsSection'];
  sections.forEach(id => {
    const sectionElement = document.getElementById(id);
    if (sectionElement) {
      sectionElement.style.display = 'none';
    }
  });

  const targetSection = document.getElementById(sectionId);
  if (targetSection) {
    targetSection.style.display = sectionId === 'mealsRow' ? 'flex' : 'block';
  }
}
//---------
document.addEventListener('DOMContentLoaded', () => {
  const menuLinks = document.querySelectorAll('#sideNavLinks .nav-link');
  menuLinks.forEach(link => {
    link.addEventListener('click', (e) => {
      e.preventDefault();
      const linkText = e.target.textContent.trim();
      sideNavLinks.classList.remove('active');
      sideNavMain.classList.remove('active');
      menuBtn.textContent = '☰';
      if (linkText === 'Search') {
        showSection('searchSection');
      }
      else if (linkText.trim() === 'Categories') {
        showSection('categoriesSection');
        getCategories();
      }
      else if (linkText === 'Area') {
        showSection('areaSection');
        getAreas();
      }
      else if (linkText === 'Ingredients') {
        showSection('ingredientsSection');
        getIngredients();
      }
      else if (linkText === 'Contact Us') {
        showContactSection();
      }
    });
  });
  const contactLink = document.querySelector('.contact-link');
  if (contactLink) {
    contactLink.addEventListener('click', function(e) {
      e.preventDefault();
      console.log('Contact link clicked!');
      hideAllSections();
      showContactSection();
      sideNavLinks.classList.remove('active');
      sideNavMain.classList.remove('active');
      menuBtn.textContent = '☰';
    });
  }
  showSection('mealsRow');
  getMeals();
});
//-------------------------------SEARCH-START-------------------------------------------------
async function searchByName(name) {
  if (name.trim() === "") {
    document.getElementById("searchResults").innerHTML = "";
    return;
  }
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${name}`);
  let data = await response.json();
  displaySearchMeals(data.meals || []);
}
async function searchByFirstLetter(letter) {
  if (letter.trim() === "") {
    document.getElementById("searchResults").innerHTML = "";
    return;
  }
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/search.php?f=${letter}`);
  let data = await response.json();
  displaySearchMeals(data.meals || []);
}
function displaySearchMeals(meals) {
  let cartona = "";
  meals.forEach(meal => {
    cartona += `
        <div class="col-md-3">
            <div class="meal" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-layer">
                    <h3 class="meal-title">${meal.strMeal}</h3>
                </div>
            </div>
        </div>`;
  });
  document.getElementById("searchResults").innerHTML = cartona;
  document.querySelectorAll(".meal").forEach(meal => {
    meal.addEventListener("click", () => {
      getMealDetails(meal.getAttribute("data-id"));
    });
  });
}
document.getElementById("searchByName").addEventListener("input", (e) => {
  searchByName(e.target.value);
});
document.getElementById("searchByLetter").addEventListener("input", (e) => {
  searchByFirstLetter(e.target.value);
});
// ----------------------------CategoriesSTART-----------------------------------------
async function getCategories() {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/categories.php`);
  let data = await response.json();
  displayCategories(data.categories);
}
function displayCategories(categories) {
  let cartona = "";

  categories.forEach(cat => {
    cartona += `
        <div class="col-md-3">
            <div class="meal category" data-category="${cat.strCategory}">
                <img src="${cat.strCategoryThumb}" alt="${cat.strCategory}">
                <div class="meal-layer">
                    <h3 class="meal-title">${cat.strCategory}</h3>
                    <p class="text-black small">${cat.strCategoryDescription.split(" ").slice(0, 10).join(" ")}...</p>
                </div>
            </div>
        </div>`;
  });
  document.getElementById("categoriesRow").innerHTML = cartona;
  document.querySelectorAll(".category").forEach(cat => {
    cat.addEventListener("click", () => {
      let categoryName = cat.getAttribute("data-category");
      getCategoryMeals(categoryName);
    });
  });
}
//   MEAL INTO categories----
async function getCategoryMeals(category) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`);
  let data = await response.json();
  displayCategoryMeals(data.meals.slice(0, 20));
}
function displayCategoryMeals(meals) {
  document.getElementById("mealsRow").style.display = "flex";
  document.getElementById("categoriesSection").style.display = "none";
  let cartona = "";
  meals.forEach(meal => {
    cartona += `
        <div class="col-md-3">
            <div class="meal" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-layer">
                    <h3 class="meal-title">${meal.strMeal}</h3>
                </div>
            </div>
        </div>`;
  });
  document.getElementById("mealsRow").innerHTML = cartona;
  document.querySelectorAll(".meal").forEach(meal => {
    meal.addEventListener("click", () => {
      getMealDetails(meal.getAttribute("data-id"));
    });
  });
}
// -----------------------------------------------------------------------
async function getAreas() {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?a=list`);
  let data = await response.json();
  displayAreas(data.meals);
}
function displayAreas(areas) {
  let cartona = "";
  areas.forEach(area => {
    cartona += `
        <div class="col-md-3">
            <div class="meal area" data-area="${area.strArea}">
                <i class="fa-solid fa-house-laptop fa-3x text-white"></i>
                <h3 class="text-white mt-2">${area.strArea}</h3>
            </div>
        </div>`;
  });
  document.getElementById("areaRow").innerHTML = cartona;
  document.querySelectorAll(".area").forEach(ar => {
    ar.addEventListener("click", () => {
      let areaName = ar.getAttribute("data-area");
      getAreaMeals(areaName);
    });
  });
}
async function getAreaMeals(area) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`);
  let data = await response.json();
  displayAreaMeals(data.meals.slice(0, 20));
}
function displayAreaMeals(meals) {
  showSection('mealsRow');
  let cartona = "";
  meals.forEach(meal => {
    cartona += `
        <div class="col-md-3">
            <div class="meal" data-id="${meal.idMeal}">
                <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                <div class="meal-layer">
                    <h3 class="meal-title">${meal.strMeal}</h3>
                </div>
            </div>
        </div>`;
  });
  document.getElementById("mealsRow").innerHTML = cartona;
  document.querySelectorAll(".meal").forEach(meal => {
    meal.addEventListener("click", () => {
      getMealDetails(meal.getAttribute("data-id"));
    });
  });
}

// ----------------------------Ingredients START-----------------------------------------
async function getIngredients() {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/list.php?i=list`);
  let data = await response.json();
  displayIngredients(data.meals.slice(0, 20));
}

function displayIngredients(ingredients) {
  let cartona = "";

  ingredients.forEach(ingredient => {
    cartona += `
        <div class="col-md-3">
            <div class="meal ingredient" data-ingredient="${ingredient.strIngredient}">
                <div class="ingredient-item bg-primary text-white p-3 rounded">
                    <i class="fa-solid fa-utensils fa-2x mb-2"></i>
                    <h5 class="mb-1">${ingredient.strIngredient}</h5>
                    <small class="d-block">${ingredient.strDescription ? ingredient.strDescription.split(' ').slice(0, 10).join(' ') + '...' : ''}</small>
                </div>
            </div>
        </div>`;
  });

  document.getElementById("ingredientsRow").innerHTML = cartona;

  document.querySelectorAll(".ingredient").forEach(ing => {
    ing.addEventListener("click", () => {
      let ingredientName = ing.getAttribute("data-ingredient");
      getIngredientMeals(ingredientName);
    });
  });
}

async function getIngredientMeals(ingredient) {
  let response = await fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?i=${ingredient}`);
  let data = await response.json();
  displayIngredientMeals(data.meals ? data.meals.slice(0, 20) : []);
}

function displayIngredientMeals(meals) {
  showSection('mealsRow');
  let cartona = "";

  if (meals.length === 0) {
    cartona = `<div class="col-12 text-center text-white"><h3>No meals found for this ingredient</h3></div>;
  `} else {
    meals.forEach(meal => {
      cartona += `
          <div class="col-md-3">
              <div class="meal" data-id="${meal.idMeal}">
                  <img src="${meal.strMealThumb}" alt="${meal.strMeal}">
                  <div class="meal-layer">
                      <h3 class="meal-title">${meal.strMeal}</h3>
                  </div>
              </div>
          </div>`;
    });
  }

  document.getElementById("mealsRow").innerHTML = cartona;
  document.querySelectorAll(".meal").forEach(meal => {
    meal.addEventListener("click", () => {
      getMealDetails(meal.getAttribute("data-id"));
    });
  });
}

// --------------------------------------------------------------------------
const nameRegex = /^[A-Za-z\s]{3,}$/;
const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
const phoneRegex = /^(\+?20|0)?1[0-25]\d{8}$/;
const ageRegex = /^(1[6-9]|[2-9]\d|\d{3,})$/;
const passwordRegex = /^(?=.[A-Za-z])(?=.\d)[A-Za-z\d]{8,}$/;

let isNameValid = false;
let isEmailValid = false;
let isPhoneValid = false;
let isAgeValid = false;
let isPasswordValid = false;
let isRePasswordValid = false;
function validateInput(elementId, regex, alertId, setValidity, isPasswordConfirm = false) {
  const inputElement = document.getElementById(elementId);
  const alertElement = document.getElementById(alertId);
  let isValid = false;
  if (isPasswordConfirm) {
    const password = document.getElementById('userPassword').value;
    isValid = inputElement.value === password && inputElement.value !== "";
  } else {
    isValid = regex.test(inputElement.value);
  }
  window[setValidity] = isValid;
  if (isValid) {
    alertElement.classList.add('d-none');
    inputElement.classList.remove('is-invalid');
    inputElement.classList.add('is-valid');
  } else {
    alertElement.classList.remove('d-none');
    inputElement.classList.add('is-invalid');
    inputElement.classList.remove('is-valid');
  }
  checkAllInputsValidity();
}
function checkAllInputsValidity() {
  const submitBtn = document.getElementById('submitBtn');
  if (isNameValid && isEmailValid && isPhoneValid && isAgeValid && isPasswordValid && isRePasswordValid) {
    submitBtn.removeAttribute('disabled');
  } else {
    submitBtn.setAttribute('disabled', 'true');
  }
}
document.getElementById('userName').addEventListener('input', () =>
  validateInput('userName', nameRegex, 'nameAlert', 'isNameValid')
);
document.getElementById('userEmail').addEventListener('input', () =>
  validateInput('userEmail', emailRegex, 'emailAlert', 'isEmailValid')
);
document.getElementById('userPhone').addEventListener('input', () =>
  validateInput('userPhone', phoneRegex, 'phoneAlert', 'isPhoneValid')
);
document.getElementById('userAge').addEventListener('input', () =>
  validateInput('userAge', ageRegex, 'ageAlert', 'isAgeValid')
);
document.getElementById('userPassword').addEventListener('input', () => {
  validateInput('userPassword', passwordRegex, 'passwordAlert', 'isPasswordValid');
  validateInput('userRePassword', null, 'repasswordAlert', 'isRePasswordValid', true);
});
document.getElementById('userRePassword').addEventListener('input', () =>
  validateInput('userRePassword', null, 'repasswordAlert', 'isRePasswordValid', true)
);

