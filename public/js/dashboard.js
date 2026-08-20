const token = localStorage.getItem("token");
const user = JSON.parse(localStorage.getItem("user"));

if (!token) {
    alert("Please login first");
    window.location.href = "login.html";
}

// Welcome User
if (user) {
    document.getElementById("welcomeUser").innerText =
        `Welcome, ${user.fullName} 👋`;
}

// Logout
document.getElementById("logoutBtn").addEventListener("click", () => {

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    window.location.href = "login.html";

});

// Load Dashboard Data
async function loadDashboard() {

    try {

        const response = await fetch(
            "http://localhost:5000/api/bookings/my",
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        const data = await response.json();

        if (!data.success) return;

        const bookings = data.bookings;

        document.getElementById("totalBookings").innerText =
            bookings.length;

        const pending = bookings.filter(
            b => b.bookingStatus === "Pending"
        ).length;

        const completed = bookings.filter(
            b => b.bookingStatus === "Delivered"
        ).length;

        const cancelled = bookings.filter(
            b => b.bookingStatus === "Cancelled"
        ).length;

        document.getElementById("pendingBookings").innerText = pending;
        document.getElementById("completedBookings").innerText = completed;
        document.getElementById("cancelledBookings").innerText = cancelled;

        const recentContainer =
            document.getElementById("recentBookingList");

        recentContainer.innerHTML = "";

        bookings.slice(0, 5).forEach((booking) => {

            recentContainer.innerHTML += `

            <div class="booking-card">

                <h3>${booking.vehicleType}</h3>

                <p><strong>Pickup:</strong> ${booking.pickupAddress}</p>

                <p><strong>Drop:</strong> ${booking.dropAddress}</p>

                <p><strong>Status:</strong> ${booking.bookingStatus}</p>

                <p><strong>Fare:</strong> ₹${booking.estimatedFare}</p>

            </div>

            `;

        });

    } catch (error) {

        console.log(error);

    }

}

loadDashboard();