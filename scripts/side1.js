import ProductModule from "./modules/ProductModule.js";

const productsOutput = document.querySelector(".product__grid");



const showProducts = (products) => {
    let htmlText = "";

    products.forEach(product => {
        htmlText += `
            <article class="col-12 col-md-6 col-lg-3 products__output">
                <p class="product__name">${product.name}</p>
                <img class="responsive-img" src="${product.image}" alt="Image of ${product.name}">
                <p class="product__price">Price: ${product.price}- kr</p>
                <div class="cart__add">
                    <label for="quantity"> Mengde:
                    <input name="quantity" class="quantity__input" type="number" min="0" max="100">
                    <button class="buy__btn"> Legg i handle kurv </button>
                </div>
            </article>
        `
    });

    productsOutput.innerHTML = htmlText;

    const buyBtn = document.querySelectorAll(".buy__btn");
    const quantityInputs = document.querySelectorAll(".quantity__input");

    // Add to cart 
    buyBtn.forEach((button, index) => {
        button.addEventListener("click", () => {
            const quantity = quantityInputs[index].value;
            ProductModule.addProductToCart(products[index], quantity);
        });
    });
};


const showAllProducts = () => {
    const products = ProductModule.getAllProducts();
    showProducts(products)
};


(() => {
    showAllProducts();
})();