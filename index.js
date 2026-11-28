const myBtn = document.querySelector('#myBtn');
const message = document.querySelector('#message');
const products = document.querySelector('#products');
const price = document.querySelector('#price');
const quantity = document.querySelector('#quantity');

let product = [];

myBtn.addEventListener('click', () => {
    addItems();
});

function addItems() {
    let productName = products.value;
    let productPrice = Number(price.value);
    let productQuantity = Number(quantity.value);

    if (productName === '' || productPrice <= 0 || productQuantity <= 0) {
        message.textContent = 'Please enter valid product details!';
        return;
    }

    let item = {
        name: productName,
        price: productPrice,
        quantity: productQuantity
    };

    product.push(item);

    displayItems();

    products.value = '';
    price.value = '';
    quantity.value = '';
}

function displayItems() {
    let output = '';
    let grandTotal = 0;

    product.forEach((item) => {
        let subtotal = item.price * item.quantity;

        grandTotal += subtotal;

        output += `
        Product: ${item.name}
            | Price: Ksh ${item.price}
            | Quantity: ${item.quantity}
            | Subtotal: Ksh ${subtotal}
            <br><br>
        `;
    });

    output += `<h3>Grand Total: Ksh ${grandTotal}</h3>`;

    message.innerHTML = output;
}