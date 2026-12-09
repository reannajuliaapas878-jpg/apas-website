// THE SLICE- CONTACT FORM

const contactForm = document.querySelector(".contact-form");

contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const email = document.getElementById("email").value;
    const subject = document.getElementById("subject").value;
    const message = document.getElementById("message").value;
    alert("Thank You, " + name + "!\n\n" + "Your message has been received.\n" + "We appreciate you connecting with The Slice!");
    contactForm.reset();
});

// BOOK NOW BUTTONS
const bookButtons = document.querySelectorAll(".book-now");
const studyZone = document.getElementById("study-zone");

bookButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const selectedZone = button.dataset.zone; 
        studyZone.value = selectedZone;
        document.getElementById("booking-form").scrollIntoView({
            behavior: "smooth"
        });
    });
});

// BOOKING FORM
const bookingForm = document.getElementById("booking-form");

bookingForm.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("booking-name").value;
    const zone = studyZone.value;
    const duration = document.getElementById("booking-duration").value;
    const date = document.getElementById("booking-date").value;

    let bookings = JSON.parse(localStorage.getItem("theSliceBookings")) || [];

    if (editingIndex !== null) {
    bookings[editingIndex] = {
        name: name,
        zone: zone,
        duration: duration,
        date: date
    };

    editingIndex = null;

    } else {
        bookings.push({
            name: name,
            zone: zone,
            duration: duration,
            date: date
        });
    }

    localStorage.setItem("theSliceBookings", JSON.stringify(bookings));

    document.getElementById("booking-result").textContent =
        "Thank you, " + name +
        "! Your " + zone +
        " booking request for " + duration +
        " on " + date +
        " has been recorded.";

    bookingForm.reset();
    renderBookings();
});


// ===== VIEW SAVED BOOKINGS =====

const viewBookingsButton = document.getElementById("view-bookings");
const bookingsList = document.getElementById("bookings-list");

let editingIndex = null;

// Study Hub photos
const bookingImages = {
    "Private Study Booths": "images/studyhub-private-booths.jpg",
    "Individual Study Desks": "images/studyhub-individual-desks.jpg",
    "Library Study Area": "images/studyhub-library-tables.jpg"
};

// DISPLAY BOOKINGS
function renderBookings() {

    const bookings = JSON.parse(localStorage.getItem("theSliceBookings")) || [];

    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
        bookingsList.textContent = "No bookings found.";
        return;
    }

    bookings.forEach(function(booking, index) {

        const bookingItem = document.createElement("div");
        bookingItem.className = "booking-card";

        // Study Hub Photo
        const photo = document.createElement("img");
        photo.src = bookingImages[booking.zone] || "images/studyhub.png";
        photo.alt = booking.zone;
        photo.className = "booking-photo";

        bookingItem.appendChild(photo);

        const content = document.createElement("div");
        content.className = "booking-card-content";

        // Booking Number
        const badge = document.createElement("span");
        badge.className = "booking-number";
        badge.textContent = "BOOKING " + (index + 1);

        content.appendChild(badge);

        // Booking Title
        const title = document.createElement("h4");
        title.textContent = booking.zone;
        content.appendChild(title);

        // Booking Details
        function addDetail(label, value) {
            const p = document.createElement("p");
            const strong = document.createElement("strong");

            strong.textContent = label + ": ";

            p.appendChild(strong);
            p.appendChild(document.createTextNode(value || ""));

            content.appendChild(p);
        }

        addDetail("Name", booking.name);
        addDetail("Study Zone", booking.zone);
        addDetail("Duration", booking.duration);
        addDetail("Date", booking.date);

        // Edit Button
        const editButton = document.createElement("button");
        editButton.type = "button";
        editButton.className = "edit-booking";
        editButton.textContent = "Edit Booking";

        editButton.addEventListener("click", function() {

            editingIndex = index;

            document.getElementById("booking-name").value = booking.name;
            document.getElementById("study-zone").value = booking.zone;
            document.getElementById("booking-duration").value = booking.duration;
            document.getElementById("booking-date").value = booking.date;

            document.getElementById("booking-form").scrollIntoView({
                behavior: "smooth"
            });

            document.getElementById("booking-result").textContent =
                "Editing Booking " + (index + 1) +
                ". Submit to save changes.";
        });

        // Delete Button
        const deleteButton = document.createElement("button");
        deleteButton.type = "button";
        deleteButton.className = "delete-booking";
        deleteButton.textContent = "Delete Booking";

        deleteButton.addEventListener("click", function() {

            let savedBookings =
                JSON.parse(localStorage.getItem("theSliceBookings")) || [];

            savedBookings.splice(index, 1);

            localStorage.setItem(
                "theSliceBookings",
                JSON.stringify(savedBookings)
            );

            renderBookings();
        });

        content.appendChild(editButton);
        content.appendChild(deleteButton);

        bookingItem.appendChild(content);
        bookingsList.appendChild(bookingItem);
    });
}

// VIEW MY BOOKINGS BUTTON
viewBookingsButton.addEventListener("click", renderBookings);

// ===== OPEN MENU POP-UP =====
function openMenu(menuId) {
    const menu = document.getElementById(menuId);

    if (menu) {
        menu.style.display = "flex";
    }
}

// ===== CLOSE MENU POP-UP =====
function closeMenu(menuId) {
    const menu = document.getElementById(menuId);

    if (menu) {
        menu.style.display = "none";
    }
}

// Close menu when clicking outside the pop-up
document.querySelectorAll(".menu-modal").forEach(function(modal) {
    modal.addEventListener("click", function(event) {
        if (event.target === modal) {
            modal.style.display = "none";
        }
    });
});
