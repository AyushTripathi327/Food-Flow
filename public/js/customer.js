
const restaurantList = document.getElementById("restaurantList");

async function loadRestaurants() {
    try {
        const response = await fetch("/api/restaurants");
        const data = await response.json();

        restaurantList.innerHTML = "";

        data.restaurants.forEach(function (restaurant) {
            const card = document.createElement("div");

            card.className = "restaurant-card";

            const name = document.createElement("h3");
            name.textContent = restaurant.name;

            const address = document.createElement("p");
            address.textContent = restaurant.address;

            const description = document.createElement("p");
            description.textContent = restaurant.description || "";

            card.appendChild(name);
            card.appendChild(address);
            card.appendChild(description);
            const menuButton = document.createElement("button");

            menuButton.textContent = "View Menu";

            menuButton.addEventListener("click", function () {
            window.location.href = "menu-list.html?restaurantId=" + restaurant.id;
      });

card.appendChild(menuButton);

            restaurantList.appendChild(card);
        });

    } catch (error) {
        restaurantList.textContent = "Unable to load restaurants.";
        console.log("Restaurant Error:", error);
    }
}

loadRestaurants();
