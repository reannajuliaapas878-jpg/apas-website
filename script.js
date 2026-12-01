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
});


// VIEW SAVED BOOKINGS

const viewBookingsButton = document.getElementById("view-bookings");
const bookingsList = document.getElementById("bookings-list");

let editingIndex = null;

viewBookingsButton.addEventListener("click", function() {
    const bookings = JSON.parse(localStorage.getItem("theSliceBookings")) || [];

    bookingsList.innerHTML = "";

    if (bookings.length === 0) {
        bookingsList.textContent = "No bookings found.";
        return;
    }

    bookings.forEach(function(booking, index) {
        const bookingItem = document.createElement("div");

        bookingItem.innerHTML = `
            <h4>Booking ${index + 1}</h4>
            <p><strong>Name:</strong> ${booking.name}</p>
            <p><strong>Study Zone:</strong> ${booking.zone}</p>
            <p><strong>Duration:</strong> ${booking.duration}</p>
            <p><strong>Date:</strong> ${booking.date}</p>

            <button type="button" class="edit-booking">Edit Booking</button>
            <button type="button" class="delete-booking">Delete Booking</button>
            <hr>
        `;

        bookingsList.appendChild(bookingItem);

        // EDIT BOOKING
        const editButton = bookingItem.querySelector(".edit-booking");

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
                "Editing Booking " + (index + 1) + ". Submit to save changes.";
        });

        // DELETE BOOKING
        const deleteButton = bookingItem.querySelector(".delete-booking");

        deleteButton.addEventListener("click", function() {
            let savedBookings = JSON.parse(localStorage.getItem("theSliceBookings")) || [];

            savedBookings.splice(index, 1);

            localStorage.setItem("theSliceBookings", JSON.stringify(savedBookings));

            viewBookingsButton.click();
        });
    });
});
