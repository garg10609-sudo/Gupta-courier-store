// =================================
// GUPTA COURIER STORE
// BOOKING FORM JAVASCRIPT
// =================================

console.log("Gupta Courier Store website loaded successfully!");

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        // Get customer details
        const name = document.getElementById("customerName").value.trim();
        const phone = document.getElementById("customerPhone").value.trim();
        const pickup = document.getElementById("pickup").value.trim();
        const destination = document.getElementById("destination").value.trim();
        const parcelType = document.getElementById("parcelType").value;
        const details = document.getElementById("parcelDetails").value.trim();

        // Prepare WhatsApp message
        const message = `Hello Gupta Courier Store!

New Booking Enquiry

Customer Name: ${name}
Customer Phone: ${phone}
Pickup Address: ${pickup}
Delivery Destination: ${destination}
Parcel Type: ${parcelType}
Parcel Details: ${details || "Not provided"}`;

        // WhatsApp business number
        const whatsappNumber = "919530745886";

        // Create WhatsApp URL
        const whatsappURL =
            "https://wa.me/" + whatsappNumber +
            "?text=" + encodeURIComponent(message);

        // Open WhatsApp
        window.open(whatsappURL, "_blank", "noopener,noreferrer");

    });

}