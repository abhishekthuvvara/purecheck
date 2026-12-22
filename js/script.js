// ============================================================
// PURECHECK FUNCTION FILE
// This is the only JavaScript file. It controls the small actions.
// Edit the FOOD_DATA, TEAM_DATA, or GALLERY_DATA lists to change content.

// FOOD_DATA: Add or edit a food by copying one object and changing its values.
const FOOD_DATA = [
  { name:"Milk", type:"dairy", icon:"🥛", summary:"A daily dairy product that may be diluted or mixed with additives.", adulterants:["Water – may dilute the milk.","Starch – may be added to thicken diluted milk.","Detergent – may create unusual foam."], risks:["Dilution can reduce nutritional value.","Unsafe additives may cause digestive irritation."], observation:"Some educational checks describe a blue colour after iodine as a possible starch indication. This is not a confirmation." },
  { name:"Paneer", type:"dairy", icon:"🧀", summary:"A milk product that may contain starch or non-dairy fillers.", adulterants:["Starch – may increase firmness or weight.","Non-dairy fillers – may replace some milk solids."], risks:["Fillers can lower protein content.","Poor-quality substitutes may cause digestive discomfort."], observation:"An iodine colour change may suggest starch. Do not treat a home observation as a final result." },
  { name:"Rice", type:"grains", icon:"🍚", summary:"A staple grain that should be checked for unusual foreign matter.", adulterants:["Stones or other foreign matter.","Artificial polishing or colouring may be a concern."], risks:["Foreign matter can cause injury or contamination."], observation:"Spread a small quantity on a clean tray and visually check for foreign particles. This is only a basic visual check." },
  { name:"Turmeric", type:"spices", icon:"🌕", summary:"A common spice that may be mixed with unwanted colour or fillers.", adulterants:["Artificial colours – may be used to intensify appearance.","Chalk or other fillers – may increase weight."], risks:["Non-food colours or fillers may be harmful."], observation:"Colour and appearance alone cannot establish purity. Refer to official guidance or a laboratory." },
  { name:"Chilli powder", type:"spices", icon:"🌶️", summary:"A powdered spice that may contain added colour or fillers.", adulterants:["Artificial colour.","Brick powder or other fillers."], risks:["Unknown additives may irritate the digestive system."], observation:"Do not taste suspicious samples. Appearance alone cannot confirm adulteration." },
  { name:"Sugar", type:"other", icon:"🍬", summary:"A kitchen staple that may contain unwanted white powders.", adulterants:["Chalk powder.","Washing soda or other non-food chemicals."], risks:["Non-food chemicals may cause irritation or illness."], observation:"Do not taste or handle suspicious powders. Seek professional testing." }
];

// TEAM_DATA: Change names, roles, and image paths to update the team section.
const TEAM_DATA = [
  { name:"Shaik Riyaz", role:"Team Leader", image:"assets/team/member-1.png" },
  { name:"Tamatam Ashok Reddy", role:"Team Member", image:"assets/team/member-2.png" },
  { name:"Bommi Koushik", role:"Team Member", image:"assets/team/member-3.png" },
  { name:"Thuvvara Abhishek", role:"Team Member", image:"assets/team/member-4.png" },
  { name:"Utukuri Pardhiv Reddy", role:"Team Member", image:"assets/team/member-5.png" }
];

// GALLERY_DATA: Change image paths or add another object to add a gallery photo.
const GALLERY_DATA = [
  "assets/gallery/food-biryani.jpg", "assets/gallery/fried-rice.jpg",
  "assets/gallery/street-cook.jpg", "assets/gallery/fruit-vendor.jpg",
  "assets/gallery/project-team.jpg", "assets/gallery/bakery-team.jpg",
  "assets/gallery/team-shop.jpg"
];

// Store current filter so search and category buttons work together.
let selectedFilter = "all";

// Find the HTML elements once so the script does not search repeatedly.
const foodGrid = document.getElementById("foodGrid");
const foodSearch = document.getElementById("foodSearch");
const resultCount = document.getElementById("resultCount");
const detailsPanel = document.getElementById("foodDetails");

// Draw food cards based on current search text and category.
function showFoods() {
  const word = foodSearch.value.trim().toLowerCase(); // Read and normalize search text.
  const matches = FOOD_DATA.filter(food => { // Keep foods matching both active controls.
    const categoryMatch = selectedFilter === "all" || food.type === selectedFilter;
    const searchable = (food.name + " " + food.summary + " " + food.adulterants.join(" ")).toLowerCase();
    return categoryMatch && searchable.includes(word);
  });
  resultCount.textContent = matches.length + " food item(s) found."; // Update result status.
  foodGrid.innerHTML = ""; // Clear old cards before drawing new cards.
  if (matches.length === 0) { foodGrid.innerHTML = '<p>No matching food found. Try another word.</p>'; return; }
  matches.forEach(food => { // Create one card for each matching food.
    const card = document.createElement("article");
    card.className = "food-card";
    card.innerHTML = `<div class="food-icon">${food.icon}</div><h3>${food.name}</h3><p>${food.summary}</p><button class="card-button" type="button">View details</button>`;
    card.querySelector("button").addEventListener("click", () => showDetails(food)); // Open that food's details.
    foodGrid.appendChild(card); // Add the completed card to the page.
  });
}

// Display details after a user presses a food card button.
function showDetails(food) {
  detailsPanel.hidden = false; // Make the detail panel visible.
  detailsPanel.innerHTML = `<button class="close-button" type="button" aria-label="Close details">×</button>
    <h2>${food.icon} ${food.name}</h2><p>${food.summary}</p>
    <h3>Possible adulterants</h3><ul>${food.adulterants.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>Possible health concerns</h3><ul>${food.risks.map(item => `<li>${item}</li>`).join("")}</ul>
    <h3>Educational observation</h3><p>${food.observation}</p>
    <p><strong>Important:</strong> Do not taste or swallow test samples. Home observations are indicative only and laboratory testing is needed for confirmation.</p>`;
  detailsPanel.querySelector(".close-button").addEventListener("click", () => { detailsPanel.hidden = true; }); // Close panel.
  detailsPanel.scrollIntoView({ behavior:"smooth", block:"nearest" }); // Bring details into view.
}

// Search input: update cards whenever the user types.
foodSearch.addEventListener("input", showFoods);

// Category buttons: change selected category and refresh the cards.
document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter; // Read category from the button's data-filter value.
    document.querySelectorAll("[data-filter]").forEach(item => item.classList.remove("active"));
    button.classList.add("active"); // Highlight the selected category.
    showFoods(); // Refresh visible foods.
  });
});

// Dark/light theme button: add or remove the dark class from the page.
document.getElementById("themeButton").addEventListener("click", () => {
  document.body.classList.toggle("dark"); // CSS changes the colours when this class exists.
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeButton").textContent = isDark ? "☀️ Light mode" : "🌙 Dark mode";
});

// Mobile menu button: show or hide navigation links on smaller screens.
document.getElementById("menuButton").addEventListener("click", () => {
  const nav = document.getElementById("navigation");
  nav.classList.toggle("open");
  document.getElementById("menuButton").setAttribute("aria-expanded", nav.classList.contains("open"));
});

// Build the team cards from TEAM_DATA.
const teamGrid = document.getElementById("teamGrid");
TEAM_DATA.forEach(member => {
  const item = document.createElement("article");
  item.className = "team-card";
  item.innerHTML = `<img src="${member.image}" alt="Photo of ${member.name}" loading="lazy"><h3>${member.name}</h3><p>${member.role}</p>`;
  teamGrid.appendChild(item);
});

// Build the gallery images from GALLERY_DATA.
const galleryGrid = document.getElementById("galleryGrid");
GALLERY_DATA.forEach((imagePath, index) => {
  const image = document.createElement("img");
  image.src = imagePath;
  image.alt = "PureCheck project gallery photo " + (index + 1);
  image.loading = "lazy"; // Loads images as the visitor scrolls near them.
  galleryGrid.appendChild(image);
});

// Initial page render: show every food when the site first opens.
showFoods();
