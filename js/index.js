
const recipes = [
  {
    title: "Creamy Tomato Pasta",
    img: "images/What-s For Dinner - 11_29_2025 10-35-44 PM/meal1.jpeg",
    rating: 4.5,
    reviews: 210,
    prepTime: "10 min",
    cookTime: "20 min",
    servings: 2,
    level: "Easy",
    cuisine: "Italian",

    ingredients1: 
    "200g pasta",
    ingredients2: 
    "1 cup tomato sauce",
    ingredients3: 
    "1/2 cup heavy cream",
    ingredients4: 
    "2 tablespoons butter",
    ingredients5: 
    "Salt & black pepper",

    instruction1: 
    "Boil pasta until al dente.",
    instruction2: 
    "Melt butter in a pan.",
    instruction3: 
    "Add tomato sauce and simmer 3 minutes.",
    instruction4: 
    "Add heavy cream and mix well.",
    instruction5: 
    "Add pasta and season.",

    nutrition1: 
    "420 calories",
    nutrition2: 
    "12g protein",
    nutrition3: 
    "55g carbs",
    nutrition4: 
    "16g fat",
    nutrition5: 
    "580mg sodium",
    extended: true
  },

  {
    title: "Garlic Butter Shrimp",
    img: "images/What-s For Dinner - 11_29_2025 10-35-44 PM/meal2.jpeg",
    rating: 4.8,
    reviews: 330,
    prepTime: "5 min",
    cookTime: "7 min",
    servings: 2,
    level: "Easy",
    cuisine: "Seafood",

    ingredients1:"300g shrimp",
    ingredients2:"3 garlic cloves, minced",
    ingredients3:"3 tablespoons butter",
    ingredients4:"1 tablespoon lemon juice",
    ingredients5:"Parsley",

    instruction1:"Melt butter in a pan.",
    instruction2:"Add garlic and sauté 1 minute.",
    instruction3:"Add shrimp and cook 3–4 minutes.",
    instruction4:"Add lemon juice and parsley.",
    instruction5:"Serve warm.",

    nutrition1:"260 calories",
    nutrition2:"24g protein",
    nutrition3:"4g carbs",
    nutrition4:"16g fat",
    nutrition5:"680mg sodium",
    extended: false,
  },

  {
    title: "Beef & Veggie Skillet",
    img: "images/What-s For Dinner - 11_29_2025 10-35-44 PM/meal3.jpeg",
    rating: 4.4,
    reviews: 150,
    prepTime: "15 min",
    cookTime: "20 min",
    servings: 3,
    level: "Intermediate",
    cuisine: "American",

    ingredients1: "400g ground beef",
    ingredients2: "1 bell pepper, chopped",
    ingredients3: "1 onion, diced",
    ingredients4: "1 cup mixed vegetables",
    ingredients5: "Soy sauce",

    instruction1: "Brown beef in a skillet.",
    instruction2: "Add onion and pepper.",
    instruction3: "Add vegetables and cook 5 min.",
    instruction4: "Add soy sauce and mix.",
    instruction5: "Serve hot.",

    nutrition1: "390 calories",
    nutrition2: "32g protein",
    nutrition3: "15g carbs",
    nutrition4: "22g fat",
    nutrition5: "720mg sodium",
    extended: true
  },

  {
    title: "Chicken Rice Bowl",
    img: "images/What-s For Dinner - 11_29_2025 10-35-44 PM/meal4.jpeg",
    rating: 4.6,
    reviews: 260,
    prepTime: "10 min",
    cookTime: "15 min",
    servings: 2,
    level: "Easy",
    cuisine: "Asian",

    ingredients1: "2 chicken breasts",
    ingredients2: "1 cup cooked rice",
    ingredients3: "2 tablespoons soy sauce",
    ingredients4: "1 tablespoon honey",
    ingredients5: "1 teaspoon garlic powder",

    instruction1: "Cut chicken into cubes.",
    instruction2: "Cook in a pan until golden.",
    instruction3: "Add soy sauce and honey.",
    instruction4: "Stir for 2 minutes.",
    instruction5: "Serve over rice.",

    nutrition1: "450 calories",
    nutrition2: "28g protein",
    nutrition3: "52g carbs",
    nutrition4: "10g fat",
    nutrition5: "900mg sodium",
    extended: false
  }
  ,

  {
    title: "Veggie Omelette",
    img: "images/What-s For Dinner - 11_29_2025 10-35-44 PM/meal5.jpeg",
    rating: 4.3,
    reviews: 98,
    prepTime: "5 min",
    cookTime: "5 min",
    servings: 1,
    level: "Easy",
    cuisine: "Mediterranean",

    ingredients1: "2 eggs",
    ingredients2: "1 tomato, chopped",
    ingredients3: "1/4 cup cheese",
    ingredients4: "1/4 cup bell pepper",
    ingredients5: "Salt & pepper",

    instruction1: "Beat eggs in a bowl.",
    instruction2: "Heat oil in a pan.",
    instruction3: "Add veggies and sauté 1 min.",
    instruction4: "Pour eggs and add cheese.",
    instruction5: "Cook until set.",

    nutrition1: "310 calories",
    nutrition2: "20g protein",
    nutrition3: "6g carbs",
    nutrition4: "22g fat",
    nutrition5: "400mg sodium",
    extended: true,
  }
];


 var demo=document.getElementById ("demo");

 function change(){
   var i = Math.floor(Math.random() * recipes.length);
 
  demo.innerHTML=`  <div class="container py-5">
<div class="row align-items-stretch">

    
<div class="col-md-5 col-lg-4 position-relative ">
 <div class="h-100">
   <img src="${recipes[i].img}" 
       alt="photo" class="img-fluid rounded-start-5  h-100 w-100 object-fit-cover">
 </div>

 
  <div class="position-absolute top-0 start-0  px-2 py-1 bg-light text-white rounded m-2 ms-3 rounded-4">
    <span class="yellow-colour"><i class="fa-solid fa-star"></i></span> <span class="text-black fw-bold">4.8</span> <span class="text-secondary">(356 reviews)</span>
  </div>
  <div class="position-absolute bottom-0  text-center ms-4 bg-light w-75 mb-3 d-flex flex-row justify-content-evenly p-2 rounded-4">
<div class="d-flex flex-column">
  <span class="bg-colour-orange"><i class="fa-solid fa-clock"></i></span>
  <span class="text-secondary">Prep Time</span>
  <span class="fw-bold text-black">${recipes[i].prepTime}</span>
</div>
<div class="d-flex flex-column">
  <span class="text-danger"><i class="fa-solid fa-fire-burner"></i></span>
  <span class="text-secondary">Cook Time</span>
  <span class="fw-bold text-black">${recipes[i].cookTime}</span>
</div>
<div class="d-flex flex-column">
  <span class="text-primary"><i class="fa-solid fa-users"></i></span>
  <span class="text-secondary">Servings</span>
  <span class="fw-bold text-black">${recipes[i].servings}</span>
</div>
  </div>
</div>

<div class="col-md-7 col-lg-8 overflow h">
  <div>
      
    <div class="ms-4 mt-4 ">
      <span class="inter p-2 rounded-5 fw-bold  fs-6">${recipes[i].level}</span>
      <span class="Med p-2 rounded-5 fw-bold ">${recipes[i].cuisine}</span>
    </div>



<div class="d-flex flex-row align-items-center justify-content-between">
  <div class="ms-4 mt-3">
  <h1 class="fw-bold mb-1 ">
    ${recipes[i].title}
  </h1>
  <p>Juicy homemade burger with all the fixings</p>
</div>
<div>
  <span class="title-logo p-3 rounded-4"><i class="fa-solid fa-bookmark"></i></span>
  <span class="title-logo p-3 rounded-4"><i class="fa-solid fa-share-nodes"></i></span>
</div>
</div>

${recipes[i].extended ? `
<div class="danger d-flex align-items-center ms-4 rounded-4 borderr">
  <div class="width-fit-content"><span class="text-danger ms-4 fs-5"><i class="fa-solid fa-triangle-exclamation"></i></span></div>
  <div class="width-fit-content ms-2">
    <h5 class="text-danger fw-bold mt-2 mb-0"> Extended Preparation Time</h5>
    <p class="text-danger">This recipe requires more than 45 minutes to prepare. Plan accordingly!</p>
  </div>
</div>` : ''}


  </div>
        <ul class="nav nav-tabs  mt-4" id="myTab" role="tablist">
          <li class="nav-item ms-5" role="presentation">
            <button class="nav-link active" id="ingredients-tab" data-bs-toggle="tab" data-bs-target="#ingredients" type="button" role="tab">
              <span class="me-1"><i class="fa-solid fa-list-check"></i></span>Ingredients
            </button>
          </li>
          <li class="nav-item ms-5" role="presentation">
            <button class="nav-link" id="instructions-tab" data-bs-toggle="tab" data-bs-target="#instructions" type="button" role="tab">
            <span class="me-1"><i class="fa-solid fa-book-open"></i></span> Instructions
            </button>
          </li>
          <li class="nav-item ms-5" role="presentation">
            <button class="nav-link" id="nutrition-tab" data-bs-toggle="tab" data-bs-target="#nutrition" type="button" role="tab">
            <span class="me-1"><i class="fa-solid fa-chart-pie"></i></span> Nutrition
            </button>
            </li>
          <li class="nav-item ms-5" role="presentation">
            <button class="nav-link" id="tips-tab" data-bs-toggle="tab" data-bs-target="#tips" type="button" role="tab">
          <span class="me-1"><i class="fa-solid fa-lightbulb"></i></span> Chifs tips
            </button>
          </li>
        </ul>

        <div class="tab-content p-3" id="myTabContent">
          <div class="tab-pane fade show active ooo p-3 rounded-4 overflow hh " id="ingredients" role="tabpanel">
            <ul>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 1</span>${recipes[i].ingredients1}</li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 2</span>${recipes[i].ingredients2}</li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 3</span>${recipes[i].ingredients3}</li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 4</span> ${recipes[i].ingredients4}</li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 5</span> ${recipes[i].ingredients5} </li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 6</span> ${recipes[i].ingredients1} </li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 7</span> ${recipes[i].ingredients2}</li>
              <li class="mt-3"><span class="p-1 px-2 logo-orange text-light rounded-circle  width-fit-content "> 8</span>${recipes[i].ingredients3} </li>
            
          
            </ul>
          </div>

          <div class="tab-pane fade overflow hh" id="instructions" role="tabpanel">
           <ul>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">1</span> ${recipes[i].instruction1}</li>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">2</span> ${recipes[i].instruction2}</li>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">3</span>  ${recipes[i].instruction3}</li>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">4</span>  ${recipes[i].instruction4}</li>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">5</span>  ${recipes[i].instruction5}</li>
            <li class="mt-5"> <span class="py-3 px-4 rounded-4 width-fit-content text-light logo-orange fw-bold">6</span>  ${recipes[i].instruction1}</li>
           </ul>
          </div>

          <div class="tab-pane fade" id="nutrition" role="tabpanel">
        <div class="d-flex justify-content-between align-items-center">
          <div class="left w-50">
          <div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
          <div class="d-flex flex-row align-items-center ">
        <span class="rounded-3 p-2 width-fit-content title-logoo"> <i class="fa-solid fa-fire-burner"></i> </span> <h5 class="ms-2">Calories</h5>
          </div>
          <div class="fw-bold"><h4>540 kcal</h4></div>
</div>
<div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
 <div class="d-flex flex-row align-items-center "> <span class="bg-yellow p-2 rounded-3"><i class="fa-brands fa-pagelines"></i></span> 
  <h5 class="ms-2">${recipes[i].nutrition1}</h5> </div>
  <h4>${recipes[i].nutrition2}</h4>
</div>
<div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
 <div class="d-flex flex-row align-items-center ">
  <span class="bg-green p-2 rounded-3"><i class="fa-solid fa-seedling"></i></span> 
  <h5 class="ms-2">${recipes[i].nutrition3}</h5> 
 </div>
  <h4>${recipes[i].nutrition4}</h4>
</div>
          </div>

          <div class="right w-50 ms-3">
<div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
 <div class="d-flex flex-row align-items-center ">
   <span class="bg-blue p-2 rounded-3"><i class="fa-solid fa-dumbbell"></i></span> 
  <h5 class="ms-2">${recipes[i].nutrition5}</h5> 
 </div>
  <h4 >${recipes[i].nutrition1}</h4>
</div>
<div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
 <div class="d-flex flex-row align-items-center ">
   <span class="bg-red p-2 rounded-3"><i class="fa-solid fa-droplet"></i></span> 
  <h5 class="ms-2">${recipes[i].nutrition2}</h5> 
 </div>
  <h4 >${recipes[i].nutrition3}</h4>
</div>
<div class="d-flex flex-row align-items-center justify-content-between  bg-grey p-3 rounded-4 mt-2">
 <div class="d-flex flex-row align-items-center">
   <span class="bg-pink p-2 rounded-3"><i class="fa-solid fa-cube"></i></span> 
  <h5 class="ms-2">${recipes[i].nutrition4}</h5> 
 </div>
  <h4 >${recipes[i].nutrition5}</h4>
</div>
          </div>
        </div>
          </div>

          <div class="tab-pane fade" id="tips" role="tabpanel">
          
          <div class="p-3 bg-yelloww rounded-4 d-flex flex-row  boorder mt-2">
            <span class="bg-orange fw-bold me-1 "><i class="fa-solid fa-circle-check"></i></span>
            <p>${recipes[i].instruction1}</p>
          </div>
          <div class="p-3 bg-yelloww rounded-4 d-flex flex-row  boorder mt-2">
            <span class="bg-orange fw-bold me-1 "><i class="fa-solid fa-circle-check"></i></span>
            <p>${recipes[i].instruction2}</p>
          </div>
          <div class="p-3 bg-yelloww rounded-4 d-flex flex-row  boorder mt-2">
            <span class="bg-orange fw-bold me-1 "><i class="fa-solid fa-circle-check"></i></span>
            <p>${recipes[i].instruction3}</p>
          </div>
          <div class="p-3 bg-yelloww rounded-4 d-flex flex-row  boorder mt-2">
            <span class="bg-orange fw-bold me-1 "><i class="fa-solid fa-circle-check"></i></span>
            <p>${recipes[i].instruction4}</p>
          </div>
          </div>
<div class="border-top mt-5"> 
<div >
            <button onclick="change()"  class="buu btn border-0 text-white p-3 rounded-3 mt-3 fw-bold "> <span class="me-1"><i class="fa-solid fa-arrows-rotate"></i></span>Try Another Recipe </button>
          </div>
</div>
          
        </div>
</div>
</div>
    </div> `
 }


















 