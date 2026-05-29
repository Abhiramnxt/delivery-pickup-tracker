const orderForm = document.getElementById("orderForm");
const customerName = document.getElementById("customerName");
const productName = document.getElementById("productName");
const orderStatus = document.getElementById("orderStatus");
const searchInput = document.getElementById("searchInput");
const ordersContainer = document.getElementById("ordersContainer");

const totalOrders = document.getElementById("totalOrders");
const pendingOrders = document.getElementById("pendingOrders");
const deliveredOrders = document.getElementById("deliveredOrders");

let orders = [];

orderForm.addEventListener("submit", function(e) {
    e.preventDefault();

    const order = {
        id: Date.now(),
        customer: customerName.value,
        product: productName.value,
        status: orderStatus.value
    };

    orders.push(order);

    customerName.value = "";
    productName.value = "";
    orderStatus.value = "Pending";

    displayOrders();
});

function displayOrders() {
    ordersContainer.innerHTML = "";

    orders.forEach(function(order) {
        const card = document.createElement("div");
        card.className = "order-card";

        card.innerHTML = `
            <h3>${order.customer}</h3>
            <p><strong>Product:</strong> ${order.product}</p>
            <p><strong>Status:</strong> ${order.status}</p>

            <select onchange="changeStatus(${order.id}, this.value)">
                <option value="Pending" ${order.status === "Pending" ? "selected" : ""}>Pending</option>
                <option value="Ready for Pickup" ${order.status === "Ready for Pickup" ? "selected" : ""}>Ready for Pickup</option>
                <option value="Dispatched" ${order.status === "Dispatched" ? "selected" : ""}>Dispatched</option>
                <option value="Delivered" ${order.status === "Delivered" ? "selected" : ""}>Delivered</option>
            </select>

            <button onclick="deleteOrder(${order.id})">
                Delete
            </button>
        `;

        ordersContainer.appendChild(card);
    });

    updateStats();
}

function updateStats() {
    totalOrders.textContent = orders.length;

    pendingOrders.textContent = orders.filter(function(order) {
        return order.status === "Pending";
    }).length;

    deliveredOrders.textContent = orders.filter(function(order) {
        return order.status === "Delivered";
    }).length;
}

window.changeStatus = function(id, status) {
    orders.forEach(function(order) {
        if (order.id === id) {
            order.status = status;
        }
    });

    displayOrders();
};

window.deleteOrder = function(id) {
    orders = orders.filter(function(order) {
        return order.id !== id;
    });

    displayOrders();
};

searchInput.addEventListener("keyup", function() {
    const searchText = searchInput.value.toLowerCase();

    const cards = document.querySelectorAll(".order-card");

    cards.forEach(function(card) {
        if (card.textContent.toLowerCase().includes(searchText)) {
            card.style.display = "block";
        } else {
            card.style.display = "none";
        }
    });
});

displayOrders();