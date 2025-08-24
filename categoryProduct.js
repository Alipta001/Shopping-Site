const row = document.getElementById("product-row");
const params = new URLSearchParams(window.location.search);
const productIds = params.get("id").split(",");
const backBtn = document.getElementById("back-btn");
const header = document.getElementById("category-header");

async function getDataByCategory() {
  try {
    /* for(let id of productIds){
    let response = await fetch(`https://dummyjson.com/products/${id}`);
    const product = await response.json(); */

    //chatgpt
    const response = await Promise.all(
      productIds.map((id) => fetch(`https://dummyjson.com/products/${id}`))
    );

    // Convert all to JSON
    const products = await Promise.all(response.map((res) => res.json()));

    /* const fragment = document.createDocumentFragment(); */
  
    products.forEach((product) => {
      header.innerText = `${product.category} Products`
      const col = document.createElement("div");
      col.className = "col-xl-3 col-md-6 col-sm-12 mb-5 mx-auto";
      const card = document.createElement("div");
      card.classList.add("card");
      const img = document.createElement("img");
      img.src = product.images[0];
      img.alt = "example";
      img.className = "card-img-top";
      img.style.objectFit = "cover";
      img.style.width = "100px";

      const cardBody = document.createElement("div");
      cardBody.className = "card-body";
      cardBody.innerHTML = `
        <h5 class="card-title">${product.title}</h5>
        <p class="card-text">${product.description}</p>`;
      card.appendChild(img);
      card.appendChild(cardBody);
      col.appendChild(card);
      /* fragment.appendChild(col); */
      row.appendChild(col);
    });
   
    /* row.appendChild(fragment); */
  } catch {
    console.error("Server Problem");
  }
}
getDataByCategory();
backBtn.addEventListener("click", ()=>{
    window.history.back();
})