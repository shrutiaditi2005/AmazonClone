const products = [
{
    id:1,
    name:"iPhone 15",
    price:79999,
    image:"https://inspireonline.in/cdn/shop/files/iPhone_15_Pro_Max_Blue_Titanium_PDP_Image_Position-1__en-IN.jpg?v=1694758548&width=1445"
},
{
    id:2,
    name:"Laptop",
    price:55000,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT8oNCV7csoInS5ym2pfrzq_-OtEqXpCVaX7EPC7LPWIQ&s=10"
},
{
    id:3,
    name:"Headphones",
    price:2999,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4BEts5j-X3yT0Bqw9zuKS9PtVxJIB2vZEWWj2kdngUQ&s=10"
},
{
    id:4,
    name:"Smart Watch",
    price:4999,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTxuQJ-2Z7Bl4_FIIqkyb2xHdyt-g84LMpIcjFfDmQ3FA&s=10"
},
{
    id:5,
    name:"Gaming Mouse",
    price:1499,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRpHf_7TNUk1FR2qs4nQTNmqqC5pCtP4iLRHD-NzlQdSA&s=10"
},
{
    id:6,
    name:"Keyboard",
    price:2499,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT3PDWLKPYt5Byt2Mo2-89fko8EjVU8eqyaq6AMXx8lZA&s=10"
},
{
    id:7,
    name:"Bluetooth Speaker",
    price:3499,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRGZ5nxA5amtgWyff1UYdKuvXowdWb8wIqaw4pXJCVRyQ&s=10"
},
{
    id:8,
    name:"Power Bank",
    price:999,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTd7yxV8zOpOtRr7LrGUMDDr5PI1tm2GhyQVVGgt8NrVw&s=10"
},
{
    id:9,
    name:"Canon DSLR Camera",
    price:45999,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRYESRxW8MdEKRfKUjGwOnMzM6epg59ayujZgurz4PSCw&s=10"
},
{
    id:10,
    name:"Sony PlayStation 5",
    price:54999,
    image:"https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ_jwuC0DgbRVUVaoq0Sn8wkEyhCm57rwYxFHUduc3EEw&s"
}
];

let cart = JSON.parse(localStorage.getItem("cart")) || [];

document.getElementById("cartCount").innerText = cart.length;

function displayProducts(productList){

    const container = document.getElementById("productContainer");

    container.innerHTML = "";

    productList.forEach(product => {

        container.innerHTML += `
        <div class="product">
            <img src="${product.image}" alt="${product.name}">
            <h3>${product.name}</h3>
            <p>₹${product.price}</p>

            <button onclick="addToCart(${product.id}, this)">
                Add to Cart
            </button>
        </div>
        `;
    });
}

function addToCart(id, button){

    const product = products.find(p => p.id === id);

    cart.push(product);

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cartCount").innerText = cart.length;

    const buttonContainer = document.createElement("div");
    buttonContainer.className = "button-group";

    buttonContainer.innerHTML = `
        <button class="added-btn" disabled>Added ✓</button>
        <button class="remove-btn">Remove</button>
    `;

    button.parentElement.replaceChild(buttonContainer, button);

    buttonContainer.querySelector(".remove-btn").onclick = function(){
        removeFromCart(id, buttonContainer);
    };
}

function removeFromCart(id, buttonContainer){

    const index = cart.findIndex(item => item.id === id);

    if(index !== -1){
        cart.splice(index, 1);
    }

    localStorage.setItem("cart", JSON.stringify(cart));

    document.getElementById("cartCount").innerText = cart.length;

    buttonContainer.outerHTML =
        `<button onclick="addToCart(${id}, this)">Add to Cart</button>`;
}

document.getElementById("search").addEventListener("keyup", function(){

    const searchValue = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchValue)
    );

    displayProducts(filteredProducts);
});

displayProducts(products);