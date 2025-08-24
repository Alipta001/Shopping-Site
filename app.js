/*  const { createElement } = require("react");  */
const container = document.querySelector("#product-container");
const row = document.querySelector("#product-row");

const input = document.getElementById("search-input");
const searchBtn = document.getElementById("search-btn");

async function getData() {
  try {
    let response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    /* console.log(data); */
    const products = data.products;
    products.forEach((product) => {
      const col = document.createElement("div");
      col.className = "col-xl-3 col-md-6 col-sm-12 mb-5 mx-auto";
      const card = document.createElement("div");
      card.classList.add("card");
      const img = document.createElement("img");
      img.src = product.images[0];
      img.alt = "example";
      img.className = "card-img-top mx-auto";
      img.style.objectFit = "cover";
      img.style.width = "100px";
      img.style.height= "100px";

      const cardBody = document.createElement("div");
      cardBody.className = "card-body";
      cardBody.innerHTML = `
        <h5 class="card-title">${product.title}</h5>
        <p class="card-text">${product.description}</p>
        <a href="product.html?id=${product.id}" target= "_blank" class="btn btn-primary">Go somewhere</a>
        `;
      card.appendChild(img);
      card.appendChild(cardBody);
      col.appendChild(card);
      row.appendChild(col);
    });
  } catch {
    console.error("Server Problem");
  }
}
let isCorrect = false;
let subCategory = "";
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") {
    event.preventDefault();
    subCategory = input.value;
    getDataByCategory(subCategory.substring(0, 4).toLowerCase());
  }
});

searchBtn.addEventListener("click", (event) => {
  event.preventDefault();
  const category = input.value;
  getDataByCategory(category);
});

async function getDataByCategory(category) {
  try {
    let response = await fetch("https://dummyjson.com/products");
    const data = await response.json();
    const products = data.products;
    let arrayOfId = [];
    products.forEach((product) => {
      if (
        product.category.substring(0, 4) ===
        category.substring(0, 4).toLowerCase()
      ) {
        arrayOfId.push(product.id);
        isCorrect = true;
      }
    });
    if (isCorrect === false) {
      alert("Search Not Found\nPlease Check the spelling");
      input.value = ""
    }

    if(arrayOfId.length !== 0)
    window.location.href = `categoryProducts.html?id=${arrayOfId.join(",")}`;
    input.value = "";
  } catch {
    console.error("Server Problem");
  }
}
getData();
