// const adminDashboard = document.getElementById("adminDashboard");

// const token = localStorage.getItem("token");

// if (!token) {
//     alert("Please login first.");
//     window.location.href = "login.html";
// }
// else {
//     adminDashboard.textContent = "Welcome to FoodFlow Admin Dashboard!";
// }
const adminDashboard = document.getElementById("adminDashboard");

const token = localStorage.getItem("token");

if (!token) {
    alert("Please login first.");
    window.location.href = "login.html";
}
else {
    const tokenPayload = token.split(".")[1];

    const user = JSON.parse(
        atob(tokenPayload.replace(/-/g, "+").replace(/_/g, "/"))
    );

    if (user.role !== "ADMIN") {
        alert("Access denied. Admin only.");
        window.location.href = "index.html";
    }
    else {
       adminDashboard.innerHTML = `
    <h3>Restaurant Management</h3>
    <a href="restaurant.html">Add Restaurant</a><br>
    <a href="restaurants.html">View Restaurants</a>

    <h3>Menu Management</h3>
    <a href="add-menu.html">Add Menu Item</a><br>
    <a href="menu-list.html">View Menu Items</a>

    <h3>Rider Management</h3>
    <a href="admin-rider-map.html">Live Rider Tracking</a>
    <a href="admin-riders.html">Manage Riders</a><br>

    <h3>Order Management</h3>
    <a href="admin-orders.html">Manage Orders</a>
`;
    }
}