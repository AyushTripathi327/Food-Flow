const ordersList = document.getElementById("ordersList");

async function loadOrders() {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const response = await fetch("/api/orders/admin/all", {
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

            const customer = document.createElement("p");
            customer.textContent = "Customer: " + order.user.name;

            const amount = document.createElement("p");
            amount.textContent = "Total Amount: ₹" + order.totalAmount;

            const status = document.createElement("p");
            status.textContent = "Status: " + order.status;

            const rider = document.createElement("p");
            rider.textContent = "Rider: " +
                (order.rider ? order.rider.name : "Not Assigned");

            card.appendChild(orderId);
            card.appendChild(customer);
            card.appendChild(amount);
            card.appendChild(status);
            card.appendChild(rider);

            const statusSelect = document.createElement("select");

            const statuses = [
                "PENDING",
                "CONFIRMED",
                "PREPARING",
                "OUT_FOR_DELIVERY",
                "DELIVERED",
                "CANCELLED"
            ];

            statuses.forEach(function (statusValue) {
                const option = document.createElement("option");
                option.value = statusValue;
                option.textContent = statusValue;

                if (order.status === statusValue) {
                    option.selected = true;
                }

                statusSelect.appendChild(option);
            });

            const updateButton = document.createElement("button");
            updateButton.textContent = "Update Status";

            updateButton.addEventListener("click", async function () {
                const updateResponse = await fetch(
                    "/api/orders/" + order.id + "/status",
                    {
                        method: "PUT",
                        headers: {
                            "Content-Type": "application/json",
                            "Authorization": "Bearer " + token
                        },
                        body: JSON.stringify({
                            status: statusSelect.value
                        })
                    }
                );

                const updateData = await updateResponse.json();

                alert(updateData.message);

                if (updateResponse.ok) {
                    loadOrders();
                }
            });

            card.appendChild(statusSelect);
            card.appendChild(updateButton);

            ordersList.appendChild(card);
        });

        if (data.orders.length === 0) {
            ordersList.textContent = "No orders found.";
        }

    } catch (error) {
        ordersList.textContent = "Unable to load orders.";
        console.log("Admin Orders Error:", error);
    }
}

loadOrders();