const bookingForm = document.getElementById("bookingForm");
const estimatedFare = document.getElementById("estimatedFare");

// ======================
// Check Login
// ======================

const token = localStorage.getItem("token");

if (!token) {
    alert("Please Login First");
    window.location.href = "login.html";
} else {

    document.getElementById("loginBtn").style.display = "none";
    document.getElementById("registerBtn").style.display = "none";

    document.getElementById("logoutBtn").style.display = "inline-block";
    document.getElementById("myBookingsNav").style.display = "block";
}

// ======================
// Live Fare Calculation
// ======================

function calculateFare() {

    const vehicle = document.getElementById("vehicleType").value;
    const distance = Number(document.getElementById("distance").value);

    let rate = 10;

    switch (vehicle) {

        case "Bike":
            rate = 8;
            break;

        case "Scooter":
            rate = 9;
            break;

        case "Tata Ace":
            rate = 18;
            break;

        case "Pickup":
            rate = 22;
            break;

        case "Mini Truck":
            rate = 28;
            break;

        case "Truck":
            rate = 40;
            break;

        case "Container":
            rate = 55;
            break;
    }

    const fare = distance * rate;

    estimatedFare.innerText = "₹" + fare;
}

document
    .getElementById("vehicleType")
    .addEventListener("change", calculateFare);

document
    .getElementById("distance")
    .addEventListener("input", calculateFare);

// ======================
// Booking
// ======================

bookingForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const bookingData = {

    pickupAddress:
        document.getElementById("pickupAddress").value,

    dropAddress:
        document.getElementById("dropAddress").value,

    vehicleType:
        document.getElementById("vehicleType").value,

    goodsType:
        document.getElementById("goodsType").value,

    weight:
        Number(document.getElementById("weight").value),

    distance:
        Number(document.getElementById("distance").value),

    scheduledDate:
        document.getElementById("scheduledDate").value,

    notes:
        document.getElementById("notes").value
};


    try {

        const response = await fetch(
            "http://localhost:5000/api/bookings",
            {

                method: "POST",

                headers: {

                    "Content-Type": "application/json",

                    Authorization: `Bearer ${token}`

                },

                body: JSON.stringify(bookingData)

            }
        );

        const data = await response.json();

        if (data.success) {

            alert("Booking Created Successfully");

            window.location.href = "my-bookings.html";

        } else {

            alert(data.message);

        }

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

});


const logoutBtn = document.getElementById("logoutBtn");

if (logoutBtn) {

    logoutBtn.addEventListener("click", () => {

        localStorage.removeItem("token");

        window.location.href = "login.html";

    });

}