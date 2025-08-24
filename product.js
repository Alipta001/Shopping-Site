const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const productDetails = document.querySelector("#product-details");


async function viewProduct() {
  try {
    const response = await fetch(`https://dummyjson.com/products/${productId}`);

    const product = await response.json();
    console.log(product);
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <!--carousel starts-->
      <div id="carouselExampleIndicators" class="carousel slide" data-bs-ride="carousel" data-bs-interval="2000"  data-bs-wrap="true">
  <div class="carousel-indicators">
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="0" class="active" aria-current="true" aria-label="Slide 1"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="1" aria-label="Slide 2"></button>
    <button type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide-to="2" aria-label="Slide 3"></button>
  </div>
  <div class="carousel-inner">
    <div class="carousel-item active">
      <img src="${product.images[0]}" class="d-block mx-auto" alt="${product.title}">
    </div>
    <div class="carousel-item">
      <img src="${product.images[1]}" class="d-block mx-auto" alt="${product.title}">
    </div>
    <div class="carousel-item">
      <img src="${product.images[2]}" class="d-block mx-auto" alt="${product.title}">
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="prev">
    <span class="carousel-control-prev-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleIndicators" data-bs-slide="next">
    <span class="carousel-control-next-icon" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>

<!--carousel ends-->

<!--card body starts-->
  <div class="card-body">
    <h5 class="card-title h2"><b>${product.title}</b></h5>
    <p class="h4">${product.price}$</p>
    <p class="card-text"><b>ABOUT:</b> <br>${product.description}</p>
    <p class= "card-text"> <b>RATING:</b> ${product.rating}</p>
    <p class= "card-text"><b>STOCKS AVAILABLE:</b> ${product.stock}</p>
    <p class="card-text"><small class="text-muted"></small></p>
    <!--card-body ends-->
      `;
    productDetails.appendChild(card);
  } catch {
    console.error("Server error");
  }
}

viewProduct();


