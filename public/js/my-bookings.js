const bookingContainer = document.getElementById("bookingContainer");

const token = localStorage.getItem("token");

// =======================
// Login Check
// =======================

if (!token) {
    alert("Please Login First");
    window.location.href = "login.html";
}

// =======================
// Load My Bookings
// =======================

async function loadBookings() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/bookings/my",
            {
                method: "GET",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        bookingContainer.innerHTML = "";

        if (!data.success || data.bookings.length === 0) {

            bookingContainer.innerHTML = `
                <div class="empty-booking">
                    <h2>No Bookings Found</h2>
                    <p>You haven't created any booking yet.</p>

                    <a href="booking.html" class="btn btn-primary">
                        Book Vehicle
                    </a>
                </div>
            `;

            return;
        }

        data.bookings.forEach((booking) => {

            bookingContainer.innerHTML += `

            <div class="booking-card">

                <h2>${booking.vehicleType}</h2>

                <p>
                    <strong>Pickup:</strong>
                    ${booking.pickupAddress}
                </p>

                <p>
                    <strong>Drop:</strong>
                    ${booking.dropAddress}
                </p>

                <p>
                    <strong>Goods:</strong>
                    ${booking.goodsType}
                </p>

                <p>
                    <strong>Weight:</strong>
                    ${booking.weight} KG
                </p>

                <p>
                    <strong>Distance:</strong>
                    ${booking.distance} KM
                </p>

                <p>
                    <strong>Fare:</strong>
                  ₹${booking.estimatedFare}
                </p>

                <p>
                    <strong>Status:</strong>
                  ${booking.bookingStatus}
                </p>

                <p>
                    <strong>Date:</strong>
                    ${new Date(
                        booking.createdAt
                    ).toLocaleDateString()}
                </p>

                <button
                    class="btn btn-outline"
                    onclick="cancelBooking('${booking._id}')">

                    Cancel Booking

                </button>

            </div>

            `;

        });

    } catch (error) {

        console.log(error);

        alert("Unable to load bookings");

    }

}

loadBookings();

// =======================
// Cancel Booking
// =======================

async function cancelBooking(id) {

    const confirmBooking = confirm(
        "Are you sure you want to cancel this booking?"
    );

    if (!confirmBooking) return;

    try {

        const response = await fetch(
            `http://localhost:5000/api/bookings/${id}`,
            {
                method: "DELETE",
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        alert(data.message);

        loadBookings();

    } catch (error) {

        console.log(error);

        alert("Server Error");

    }

}

// =======================
// Logout
// =======================

document
    .getElementById("logoutBtn")
    .addEventListener("click", () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        window.location.href = "login.html";

    });