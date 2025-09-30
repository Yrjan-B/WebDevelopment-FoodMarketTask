import ProductModule from "./modules/ProductModule.js"

const productsOutput = document.querySelector(".cart__grid");
const clearBtn = document.getElementById("clear__cart--btn");
const totalSumOutput = document.getElementById("total__output");

const showProductsInCart = () => {

    // If there are no element in the localStorage just return.
    if (!ProductModule.isProductEmpty()) {
        productsOutput.innerHTML = "Ingen produkter i kurven enda"
        
        return;
    }
    let cartArray = ProductModule.getProductArrayFromLocalStorage();
    let htmlTxt = `
        <table class="cart-table"> 
            <thead>
                <tr>
                    <th>Id</th>
                    <th>Navn</th>
                    <th>Pris</th>
                    <th>Bilde</th>
                    <th>Mengde</th>
                </tr>
            </thead>
            <tbody>
        `;
    cartArray.forEach((product) => {
        htmlTxt += `
                <tr>
                    <td>${product.id}</td>
                    <td>${product.name}</td>
                    <td>${product.price}- kr</td>
                    <td><img class="responsive__cart-img" src="${product.image}" alt="Image"></td>
                    <td>${product.amount}</td>
                </tr>
            `;
    });
    htmlTxt += `
            </tbody>
        </table>
        `
    productsOutput.innerHTML = htmlTxt;

}



clearBtn.addEventListener("click", () => {
    ProductModule.clearCart();
    totalSumOutput.innerHTML = "Total: 0- kr"
    showProductsInCart();
});

const showTotalSum = () => {
    const totalSum = ProductModule.totalSum();
    totalSumOutput.innerHTML = `Total: ${totalSum}- kr`;
}

(() => {
    showProductsInCart(),
    showTotalSum()
})();  