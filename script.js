// scripts.js
let cart = [];

document.addEventListener('DOMContentLoaded', () => {
    const buttons = document.querySelectorAll('.add-to-cart');
    buttons.forEach(button => {
        button.addEventListener('click', () => {
            const flavor = button.getAttribute('data-flavor');
            const price = parseFloat(button.getAttribute('data-price'));
            addToCart(flavor, price);
        });
    });
});

function addToCart(flavor, price) {
    const existingItem = cart.find(item => item.flavor === flavor);
    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ flavor, price, quantity: 1 });
    }
    alert(`${flavor} has been added to your cart.`);
    console.log(cart); // For debugging purposes
}

// Additional functions to view cart and proceed to checkout can be implemented here
