// Gets the checkout page elements.
const productSelect = document.getElementById("product-select");
const productImage = document.getElementById("product-image");
const productPrice = document.getElementById("product-price");
const orderButton = document.getElementById("order-button");
const checkoutMessage = document.getElementById("checkout-message");


// Stores information for each microwave.
const products = {

    small: {
        name: "FreezerRest NE-001s - Small",
        price: "$59.99",
        image: "images/microwave_small.jpeg"
    },

    medium: {
        name: "FreezerRest NE-001m - Medium",
        price: "$95.99",
        image: "images/microwave_medium.jpeg"
    },

    large: {
        name: "FreezerRest NE-001L - Large",
        price: "$149.99",
        image: "images/microwave_large.jpeg"
    }

};


// Only runs checkout code if checkout elements exist.
if (productSelect && productImage && productPrice && orderButton) {

    // Change the product image and price.
    function updateProduct() {

        const selectedProduct = productSelect.value;
        const product = products[selectedProduct];

        productImage.src = product.image;
        productImage.alt = product.name;

        productPrice.textContent = product.price;

        checkoutMessage.textContent = "";
    }


    // Checks if a product was selected on the Shop page.
    const urlParameters = new URLSearchParams(window.location.search);
    const selectedFromShop = urlParameters.get("product");

    // Automatically selects the correct product.
    if (products[selectedFromShop]) {
        productSelect.value = selectedFromShop;
    }

    // Displays selected product.
    updateProduct();


    // Updates the image and price when dropdown changes.
    productSelect.addEventListener("change", updateProduct);


    // Handles the Order Now button.
    orderButton.addEventListener("click", function() {

        const selectedProduct = productSelect.value;

        if (products[selectedProduct]) {

            // Navigate to the successful order page.
            window.location.href =
                "ordersuccessful.html?product=" + selectedProduct;

        } else {

            checkoutMessage.textContent = "Please select a product.";

        }

    });

}
