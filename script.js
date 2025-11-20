// Responsive Navbar
const menuToggle = document.getElementById("mobile-menu");
const navLinks = document.querySelector(".nav-links");

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Room Data
const roomContainer = document.getElementById("roomContainer");
if (roomContainer) {
  const rooms = [
    { type: "single", name: "Single Deluxe", price: 120, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
    { type: "double", name: "Double Comfort", price: 200, img: "https://images.unsplash.com/photo-1505691938895-1758d7feb511" },
    { type: "family", name: "Family Room", price: 280, img: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?q=80&w=1171&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { type: "suite", name: "Luxury Suite", price: 350, img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c" },
    { type: "presidential", name: "Presidential Suite", price: 500, img: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2" }
  ];

  function displayRooms(filter) {
    roomContainer.innerHTML = "";
    const filtered = filter === "all" ? rooms : rooms.filter(r => r.type === filter);

    filtered.forEach(r => {
      roomContainer.innerHTML += `
        <div class="room-card">
          <img src="${r.img}" alt="${r.name}" />
          <h3>${r.name}</h3>
          <p>₹${r.price}/night</p>
          <a href="booking.html" class="btn">Book Now</a>
        </div>
      `;
    });
  }

  displayRooms("all");

  document.querySelectorAll(".room-filter button").forEach(btn => {
    btn.addEventListener("click", () => {
      displayRooms(btn.dataset.filter);
    });
  });
}
