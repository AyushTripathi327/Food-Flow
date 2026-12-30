const ridersList = document.getElementById("ridersList");

async function loadRiders() {
    try {
        const token = localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            window.location.href = "login.html";
            return;
        }

        const response = await fetch("/api/riders", {
            headers: {
                "Authorization": "Bearer " + token
            }
        });

        const data = await response.json();

        if (!response.ok) {
            ridersList.textContent = data.message;
            return;
        }

        ridersList.innerHTML = "";

        data.riders.forEach(function (rider) {

            const card = document.createElement("div");
            card.className = "restaurant-card";

            const name = document.createElement("h3");
            name.textContent = "Name: " + rider.name;

            const email = document.createElement("p");
            email.textContent = "Email: " + rider.email;

            const phone = document.createElement("p");
            phone.textContent = "Phone: " + rider.phone;

            const vehicle = document.createElement("p");
            vehicle.textContent = "Vehicle: " + rider.vehicleType;

            const vehicleNumber = document.createElement("p");
            vehicleNumber.textContent = "Vehicle Number: " + rider.vehicleNumber;

            const status = document.createElement("p");
            status.textContent = "Status: " + rider.status;

            card.appendChild(name);
            card.appendChild(email);
            card.appendChild(phone);
            card.appendChild(vehicle);
            card.appendChild(vehicleNumber);
            card.appendChild(status);

            if (rider.status === "PENDING") {

                const approveButton = document.createElement("button");
                approveButton.textContent = "Approve";

                approveButton.addEventListener("click", async function () {

                    const approveResponse = await fetch(
                        "/api/riders/" + rider.id + "/approve",
                        {
                            method: "PUT",
                            headers: {
                                "Authorization": "Bearer " + token
                            }
                        }
                    );

                    const approveData = await approveResponse.json();

                    alert(approveData.message);

                    if (approveResponse.ok) {
                        loadRiders();
                    }
                });

                card.appendChild(approveButton);
            }

            ridersList.appendChild(card);
        });

        if (data.riders.length === 0) {
            ridersList.textContent = "No riders found.";
        }

    } catch (error) {
        ridersList.textContent = "Unable to load riders.";
        console.log("Riders Error:", error);
    }
}

loadRiders();