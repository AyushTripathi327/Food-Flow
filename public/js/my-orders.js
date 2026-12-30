const ordersList = document.getElementById("ordersList");

async function loadOrders() {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const tokenPayload = token.split(".")[1];

        const user = JSON.parse(
            atob(tokenPayload.replace(/-/g, "+").replace(/_/g, "/"))
        );

        const response = await fetch("/api/orders/" + user.id, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            ordersList.textContent = data.message;
            return;
        }

       ordersList.innerHTML = "";

data.orders.forEach(function (order) {

    const card = document.createElement("div");
    card.className = "restaurant-card";

    const orderId = document.createElement("h3");
    orderId.textContent = "Order ID: " + order.id;

    const amount = document.createElement("p");
    amount.textContent = "Total Amount: ₹" + order.totalAmount;

    const status = document.createElement("p");
    status.textContent = "Status: " + order.status;

    card.appendChild(orderId);
    card.appendChild(amount);
    card.appendChild(status);
    const detailsButton = document.createElement("button");
detailsButton.textContent = "View Details";

detailsButton.addEventListener("click", function () {
    window.location.href = "order-details.html?id=" + order.id;
});

card.appendChild(detailsButton);
  if (order.status === "PENDING") {

    const cancelButton = document.createElement("button");
    cancelButton.textContent = "Cancel Order";

    cancelButton.addEventListener("click", async function () {

        const confirmCancel = confirm("Are you sure you want to cancel this order?");

        if (!confirmCancel) {
            return;
        }

        const response = await fetch("/api/orders/" + order.id + "/cancel", {
            method: "PUT",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadOrders();
        }
    });

    card.appendChild(cancelButton);
}
    ordersList.appendChild(card);
});

  if (data.orders.length === 0) {
    ordersList.textContent = "You have no orders yet.";
  }

    } catch (error) {
        ordersList.textContent = "Unable to load orders.";
        console.log("Orders Error:", error);
    }
}

loadOrders();