
const ProductModule = (
    () => {
        const foodArray = [
            {
                id: 1,
                name: "Chipotle",
                image: "images/chipotle-pølse.jpg",
                price: 55.90
            },
            {
                id: 2,
                name: "Fårikålkjøtt",
                image: "images/fårikålkjøtt.jpg",
                price: 195.00
            },
            {
                id: 3,
                name: "Grillpølser",
                image: "images/grillpølser.jpg",
                price: 61.90
            },
            {
                id: 4,
                name: "Karbonadedeig",
                image: "images/karbonadedeig.jpg",
                price: 60.00
            },
            {
                id: 5,
                name: "Karbonader",
                image: "images/karbonader.jpg",
                price: 72.90
            },
            {
                id: 6,
                name: "Kyllingkjøttdeig",
                image: "images/kyllingkjøttdeig.jpg",
                price: 59.90
            },
            {
                id: 7,
                name: "Røkte pølser",
                image: "images/røkte-kjøttpølser.jpg",
                price: 70.00
            },
            {
                id: 8,
                name: "Wienerpølser",
                image: "images/wienerpølser.jpg",
                price: 68.90
            }
        ];


        const getAllProducts = () => foodArray;

        // Function to avoid repeating codes
        const getCart = () => {
            return JSON.parse(localStorage.getItem("cart")) || [];
        }

        // I add products to cart while also using filter to make an amount 
        // instead of reapiting the same element mamy times (makes cart more redeable for users)
        const addProductToCart = (product, quantity) => {

            const cart = getCart()

            const matchingProducts = cart.filter(item => item.id === product.id);

            // Check if quantity actually is a number
            quantity = Number(quantity);

            if (matchingProducts.length > 0) {
                matchingProducts[0].amount += quantity;
                matchingProducts[0].price = product.price * matchingProducts[0].amount;

            } else {
                cart.push({
                    ...product,
                    amount: quantity,
                    price: product.price * quantity
                });
            }

            localStorage.setItem("cart", JSON.stringify(cart));
         };

        const totalSum = () => {
            const cart = getCart()

            let totalPrice = cart.reduce((sum, product) => sum + product.price, 0);

            // Just to round the total price instead
            totalPrice = Math.ceil(totalPrice);

            return totalPrice;
        }

        // Check if there are products in the local storage or not
        const isProductEmpty = () => {
            const productsExist = localStorage.getItem("cart") === null ? false : true;
            return productsExist;
        };

        const getProductArrayFromLocalStorage = () => {
            const productsFromLocalStorage = localStorage.getItem("cart");
            const parsedProducts = JSON.parse(productsFromLocalStorage);
            return parsedProducts;
        };

        const clearCart = () => {
            localStorage.clear();
        };

        return {
            getAllProducts,
            addProductToCart,
            isProductEmpty,
            getProductArrayFromLocalStorage,
            clearCart,
            totalSum,
        };
    })();

export default ProductModule;