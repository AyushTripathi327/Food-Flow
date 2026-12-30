const orderDetails = document.getElementById("orderDetails");

async function loadOrderDetails() {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const urlParams = new URLSearchParams(window.location.search);
        const orderId = urlParams.get("id");

        const response = await fetch("/api/orders/details/" + orderId, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            orderDetails.textContent = data.message;
            return;
        }

        const order = data.order;

        orderDetails.innerHTML = "";

        const status = document.createElement("p");
        status.textContent = "Status: " + order.status;

        const amount = document.createElement("p");
        amount.textContent = "Total Amount: ₹" + order.totalAmount;
        const paymentResponse = await fetch("/api/orders/" + orderId + "/payment", {
    headers: {
        "Authorization": "Bearer " + token
    }
});

const paymentData = await paymentResponse.json();

const paymentHeading = document.createElement("h3");
paymentHeading.textContent = "Payment Details";

const paymentMethod = document.createElement("p");
paymentMethod.textContent = "Payment Method: " + paymentData.payment.paymentMethod;

const paymentStatus = document.createElement("p");
paymentStatus.textContent = "Payment Status: " + paymentData.payment.paymentStatus;

orderDetails.appendChild(paymentHeading);
orderDetails.appendChild(paymentMethod);
orderDetails.appendChild(paymentStatus); 
        const heading = document.createElement("h3");
        heading.textContent = "Ordered Items";

        orderDetails.appendChild(status);
        orderDetails.appendChild(amount);
        orderDetails.appendChild(heading);

        order.items.forEach(function (item) {
            const itemName = document.createElement("p");
            itemName.textContent = item.menuItem.name +
                " - Quantity: " + item.quantity;

            orderDetails.appendChild(itemName);
        });

    } catch (error) {
        orderDetails.textContent = "Unable to load order details.";
        console.log("Order Details Error:", error);
    }
}

loadOrderDetails();