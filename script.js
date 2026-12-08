const services = [
    {
        name: "Dry Cleaning",
        price: 500
    },
    {
        name: "Washing",
        price: 300
    },
    {
        name: "Ironing",
        price: 200
    },
    {
        name: "Premium Laundry",
        price: 800
    }
];

const serviceList = document.getElementById("serviceList");
const cart = document.getElementById("cart");
const totalEl = document.getElementById("total");

let total = 0;

services.forEach(service => {

    serviceList.innerHTML += `
    
    <div class="service">

        <h3>${service.name}</h3>

        <p>₹${service.price}</p>

        <button onclick="addItem('${service.name}',${service.price})">
            Add Item
        </button>

        <button onclick="removeItem(${service.price})">
            Remove Now
        </button>

    </div>

    `;
});

function addItem(name, price){

    const li = document.createElement("li");

    li.textContent = `${name} - ₹${price}`;

    cart.appendChild(li);

    total += price;

    totalEl.textContent = total;
}

function removeItem(price){

    total -= price;

    if(total < 0){
        total = 0;
    }

    totalEl.textContent = total;
}

function bookService(){

    document.getElementById("message").innerText =
    "Thank You For Booking the Service. We will get back to you soon!";
}

function subscribe(){

    alert("Subscribed Successfully!");
}

function scrollToBooking(){

    document.getElementById("services")
    .scrollIntoView({
        behavior:"smooth"
    });
}