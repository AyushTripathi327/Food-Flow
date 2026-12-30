
const menuList = document.getElementById("menuList");

async function loadMenu() {
    try {
        const response = await fetch("/api/menu");
        const data = await response.json();

        menuList.innerHTML = "";

        data.menuItems.forEach(function (item) {
            const card = document.createElement("div");

            card.className = "restaurant-card";

            const name = document.createElement("h3");
            name.textContent = item.name;

            const description = document.createElement("p");
            description.textContent = item.description || "";

            const price = document.createElement("p");
            price.textContent = "Price: ₹" + item.price;

            card.appendChild(name);
            card.appendChild(description);
            card.appendChild(price);
            const addButton = document.createElement("button");

addButton.textContent = "Add to Cart";

addButton.addEventListener("click", async function () {
    const token = localStorage.getItem("token");

    if (!token) {
        alert("Please login first.");
        window.location.href = "login.html";
        return;
    }

    try {
        const response = await fetch("/api/cart", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Authorization": "Bearer " + token
            },
            body: JSON.stringify({
                menuItemId: item.id,
                quantity: 1
            })
        });

        const data = await response.json();

        alert(data.message);

    } catch (error) {
        alert("Unable to add item to cart.");
        console.log("Cart Error:", error);
    }
});

card.appendChild(addButton);

            menuList.appendChild(card);
        });

    } catch (error) {
        menuList.textContent = "Unable to load menu items.";
        console.log("Menu Error:", error);
    }
}

loadMenu();
