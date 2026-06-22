const productsContainer = document.getElementById("products-container");
const productTemplate = document.getElementById("product-template");
const searchInput = document.getElementById("search-input");
const categoryButtons = document.querySelectorAll(".category-btn");

let allProducts = [];

function displayProducts(products){

    productsContainer.innerHTML = "";

    products.forEach(product => {

        const clone = productTemplate.content.cloneNode(true);

        clone.querySelector(".product-image").src = product.thumbnail;
        clone.querySelector(".product-title").textContent = product.title;
        clone.querySelector(".product-category").textContent =
            "Category: " + product.category;
        clone.querySelector(".product-price").textContent =
            "$" + product.price;
        clone.querySelector(".product-rating").textContent =
            "Rating:" + product.rating;

        clone.querySelector(".card").addEventListener("click", () => {
            showDetails(product);
        });

        productsContainer.appendChild(clone);
    });
}

fetch("https://dummyjson.com/products")
.then(res => res.json())
.then(data => {
    allProducts = data.products;
    displayProducts(allProducts);
})
.catch(error => {
    console.error(error);
    productsContainer.innerHTML =
        "<h2>Failed to load products.</h2>";
});

searchInput.addEventListener("input", () => {

    const value = searchInput.value.toLowerCase();

    const filtered = allProducts.filter(product =>
        product.title.toLowerCase().includes(value) ||
        product.category.toLowerCase().includes(value)
    );

    displayProducts(filtered);
});

categoryButtons.forEach(button => {

    button.addEventListener("click", () => {

        document
            .querySelector(".active")
            .classList.remove("active");

        button.classList.add("active");

        const category = button.dataset.category;

        if(category === "all"){
            displayProducts(allProducts);
        }
        else{

            const filtered = allProducts.filter(
                product => product.category === category
            );

            displayProducts(filtered);
        }
    });
});

function showDetails(product){

    document.getElementById("product-details").style.display = "block";

    document.getElementById("detail-image").src =
        product.thumbnail;

    document.getElementById("detail-title").textContent =
        product.title;

    document.getElementById("detail-description").textContent =
        product.description;

    document.getElementById("detail-brand").textContent =
        product.brand || "Not Available";

    document.getElementById("detail-price").textContent =
        product.price;

    document.getElementById("detail-rating").textContent =
        product.rating;

    document.getElementById("product-details")
        .scrollIntoView({behavior:"smooth"});
}
