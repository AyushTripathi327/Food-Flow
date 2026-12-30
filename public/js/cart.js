const cartList = document.getElementById("cartList");
const placeOrderButton = document.getElementById("placeOrderButton");
async function loadCart() {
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

        const response = await fetch("/api/cart/" + user.id, {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            cartList.textContent = data.message;
            return;
        }

        cartList.innerHTML = "";

        data.cart.items.forEach(function (item) {

            const card = document.createElement("div");
            card.className = "restaurant-card";

            const name = document.createElement("h3");
            name.textContent = item.menuItem.name;

            const quantity = document.createElement("p");
            quantity.textContent = "Quantity: " + item.quantity;

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + item.menuItem.price;

            const quantityInput = document.createElement("input");
            quantityInput.type = "number";
            quantityInput.value = item.quantity;
            quantityInput.min = 1;

            // Update Quantity
            const updateButton = document.createElement("button");
            updateButton.textContent = "Update Quantity";

            updateButton.addEventListener("click", async function () {

                const newQuantity = Number(quantityInput.value);

                if (newQuantity < 1 || !Number.isInteger(newQuantity)) {
                    alert("Please enter a valid quantity.");
                    return;
                }

                const updateResponse = await fetch("/api/cart/" + item.id, {
                    method: "PUT",
                    headers: {
                        "Content-Type": "application/json",
                        "Authorization": "Bearer " + token
                    },
                    body: JSON.stringify({
                        quantity: newQuantity
                    })
                });

                const updateData = await updateResponse.json();

                alert(updateData.message);

                if (updateResponse.ok) {
                    loadCart();
                }
            });

            // Remove Item
            const removeButton = document.createElement("button");
            removeButton.textContent = "Remove Item";

            removeButton.addEventListener("click", async function () {

                const confirmRemove = confirm(
                    "Are you sure you want to remove this item?"
                );

                if (!confirmRemove) {
                    return;
                }

                const removeResponse = await fetch("/api/cart/" + item.id, {
                    method: "DELETE",
                    headers: {
                        "Authorization": "Bearer " + token
                    }
                });

                const removeData = await removeResponse.json();

                alert(removeData.message);

                if (removeResponse.ok) {
                    loadCart();
                }
            });

            card.appendChild(name);
            card.appendChild(quantity);
            card.appendChild(price);
            card.appendChild(quantityInput);
            card.appendChild(updateButton);
            card.appendChild(removeButton);

            cartList.appendChild(card);
        });

        if (data.cart.items.length === 0) {
            cartList.textContent = "Your cart is empty.";
        }

    } catch (error) {
        cartList.textContent = "Unable to load cart.";
        console.log("Cart Error:", error);
    }
}
placeOrderButton.addEventListener("click", async function () {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("/api/orders", {
            method: "POST",
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        alert(data.message);

        if (response.ok) {
            loadCart();
        }

    } catch (error) {
        alert("Unable to place order.");
        console.log("Order Error:", error);
    }
});

loadCart();

