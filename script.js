// ==========================================
// SLY LAUNDRY SERVICE
// Version 1.0 - Test Mode
// ==========================================

const STORAGE_KEY = "sly_laundry_orders";

// Sample service prices (test prices in NGN)
const servicePrices = {
    "Washing": 1500,
    "Ironing": 1000,
    "Wash & Iron": 2500,
    "Dry Cleaning": 3000,
    "Pickup & Delivery": 1000
};

// ==========================================
// STORAGE
// ==========================================

function getOrders() {
    try {
        return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    } catch (error) {
        console.error("Unable to load orders:", error);
        return [];
    }
}

function saveOrders(orders) {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
}

// ==========================================
// MOBILE NAVIGATION
// ==========================================

const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuToggle.textContent =
        nav.classList.contains("active") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
    link.addEventListener("click", () => {
        nav.classList.remove("active");
        menuToggle.textContent = "☰";
    });
});

// ==========================================
// CURRENT YEAR
// ==========================================

document.getElementById("year").textContent =
    new Date().getFullYear();

// ==========================================
// PICKUP DATE VALIDATION
// ==========================================

const pickupDate = document.getElementById("pickupDate");

const today = new Date();
const localToday = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

pickupDate.min = localToday;

// ==========================================
// PRICING BUTTONS
// ==========================================

document.querySelectorAll(".price-btn").forEach(button => {

    button.addEventListener("click", () => {

        const selectedService = button.dataset.service;

        document.getElementById("serviceType").value =
            selectedService;

    });

});

// ==========================================
// ORDER ID GENERATOR
// ==========================================

function generateOrderID() {

    let orderID;

    const existingOrders = getOrders();

    do {
        const random = Math.floor(100000 + Math.random() * 900000);
        orderID = "SLY-" + random;

    } while (
        existingOrders.some(order => order.id === orderID)
    );

    return orderID;
}

// ==========================================
// BOOKING SYSTEM
// ==========================================

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("customerName").value.trim();

    const phone = document.getElementById("customerPhone").value.trim();

    const email = document.getElementById("customerEmail").value.trim();

    const service = document.getElementById("serviceType").value;

    const quantity = Number(document.getElementById("quantity").value);

    const date = document.getElementById("pickupDate").value;

    const address = document.getElementById("customerAddress").value.trim();

    const notes = document.getElementById("orderNotes").value.trim();

    // Basic validation

    if (!name || !phone || !service || !date || !address) {
        alert("Please complete all required fields.");
        return;
    }

    if (!/^[+0-9\s()-]{7,20}$/.test(phone)) {
        alert("Please enter a valid phone number.");
        return;
    }

    if (!Number.isInteger(quantity) || quantity < 1) {
        alert("Please enter a valid quantity.");
        return;
    }

    if (date < localToday) {
        alert("Please choose today or a future pickup date.");
        return;
    }

    if (!servicePrices[service]) {
        alert("Please select a valid service.");
        return;
    }

    const total = servicePrices[service] * quantity;

    const order = {

        id: generateOrderID(),

        customer: {
            name,
            phone,
            email,
            address
        },

        service,
        quantity,
        pickupDate: date,
        notes,

        price: servicePrices[service],

        total,

        status: "Pending",

        paymentStatus: "Not Paid - Test Mode",

        createdAt: new Date().toISOString()

    };

    const orders = getOrders();

    orders.unshift(order);

    saveOrders(orders);

    showBookingConfirmation(order);

    bookingForm.reset();

    pickupDate.min = localToday;

});

// ==========================================
// BOOKING CONFIRMATION
// ==========================================

function showBookingConfirmation(order) {

    const message = `
BOOKING SUCCESSFUL!

Welcome, ${order.customer.name}!

Your laundry booking has been received.

Order ID: ${order.id}

Service: ${order.service}

Quantity: ${order.quantity}

Pickup Date: ${order.pickupDate}

Total: ₦${order.total.toLocaleString("en-NG")}

Status: Pending

Payment: Test Mode - No payment collected.

Please save your Order ID to track your laundry.

Thank you for choosing SLY LAUNDRY SERVICE!
`;

    alert(message);

    document.getElementById("trackingId").value = order.id;

    document.getElementById("tracking").scrollIntoView({
        behavior: "smooth"
    });

    trackOrder(order.id);

}

// ==========================================
// ORDER TRACKING
// ==========================================

const trackingForm = document.getElementById("trackingForm");

trackingForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const orderID = document.getElementById("trackingId").value.trim();

    trackOrder(orderID);

});

function trackOrder(orderID) {

    const result = document.getElementById("trackingResult");

    const orders = getOrders();

    const order = orders.find(item =>
        item.id.toLowerCase() === orderID.toLowerCase()
    );

    if (!order) {

        result.innerHTML = `
            <p class="not-found">
                We couldn't find an order with that ID.
                Please check and try again.
            </p>
        `;

        return;
    }

    const statusColors = {

        "Pending": "#d18a00",

        "Confirmed": "#1677d2",

        "Processing": "#8e44ad",

        "Ready for Delivery": "#16865b",

        "Completed": "#16865b",

        "Cancelled": "#c0392b"

    };

    const color = statusColors[order.status] || "#1677d2";

    result.innerHTML = `
        <div class="result-card">

            <h3>Order Details</h3>

            <p><strong>Order ID:</strong> ${escapeHTML(order.id)}</p>

            <p><strong>Customer:</strong> ${escapeHTML(order.customer.name)}</p>

            <p><strong>Service:</strong> ${escapeHTML(order.service)}</p>

            <p><strong>Quantity:</strong> ${order.quantity}</p>

            <p><strong>Pickup Date:</strong> ${escapeHTML(order.pickupDate)}</p>

            <p><strong>Total:</strong> ₦${order.total.toLocaleString("en-NG")}</p>

            <p><strong>Payment:</strong> ${escapeHTML(order.paymentStatus)}</p>

            <span class="status-badge"
                style="background:${color}18;color:${color}">
                ${escapeHTML(order.status)}
            </span>

        </div>
    `;

}

// ==========================================
// BASIC HTML ESCAPING
// ==========================================

function escapeHTML(value) {

    return String(value).replace(/[&<>"']/g, character => {

        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[character];

    });

}

// ==========================================
// TEST MODE INFORMATION
// ==========================================

console.log("SLY LAUNDRY SERVICE initialized.");

console.log("Environment: TEST MODE");

console.log("Real payments: DISABLED");

console.log("Orders stored locally in this browser.");
