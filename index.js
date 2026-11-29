const myBtn = document.querySelector('#myBtn');
const message = document.querySelector('#message');
const products = document.querySelector('#products');
const price = document.querySelector('#price');
const quantity = document.querySelector('#quantity');

myBtn.addEventListener('click', () => {
    addItems();
    displayItems();
})
let product = []
function addItems() {
    let inputProducts = products.value;
    let inputPrice = Number(price.value);
    let inputQuantity = Number(quantity.value);
    let subTotals = inputPrice * inputQuantity;
    const item = {
        name: inputProducts,
        price: inputPrice,
        quantity: inputQuantity,
        totals:subTotals
    };
    product.push(item);
}
function displayItems() {
    message.textContent = '';
    product.forEach((item) => {
        item.name
        item.price
        item.quantity 
        message.textContent += `
    Product: ${item.name}
    Price: ${item.price}
    Quantity: ${item.quantity}
    Subtotal: ${item.totals}

`;
    });
}
