function calculateSubtotal(service, sessions) {
    let price;

    switch(service) {
        case "Dental Check-up":
            price = 850;
            break;
        case "Eye Check-up":
            price = 900;
            break;
        case "Physical Exam":
            price = 800;
            break;
        default:
            return 0;
    }

    return price * sessions;
}

function calculateDiscount(total, custType) {
    if (custType === "PWD/Senior") {
        return total * 0.15;
    }
    return 0;
}

function printSummary() {

    let name = document.getElementById("fullname").value;
    let id = document.getElementById("idnum").value;
    let service = document.getElementById("service").value;
    let sessions = parseInt(document.getElementById("sessions").value);
    let custType = document.getElementById("custType").value;

    let subtotal = calculateSubtotal(service, sessions);
    let discount = calculateDiscount(subtotal, custType);
    let total = subtotal - discount;

    let serviceLabel = "";

    switch(service) {
        case "Dental Check-up":
            serviceLabel = "Dental Check-up (PHP 850)";
            break;
        case "Eye Check-up":
            serviceLabel = "Eye Check-up (PHP 900)";
            break;
        case "Physical Exam":
            serviceLabel = "Physical Exam (PHP 800)";
            break;
    }

    document.getElementById("output").innerHTML = `
        <h2>APPOINTMENT SUMMARY</h2>
        <p>Name: ${name}</p>
        <p>ID #: ${id}</p>
        <p>Order: ${serviceLabel}</p>
        <p>Quantity: ${sessions}</p>
        <p>Subtotal: PHP ${subtotal}</p>
        <p>Discount: PHP ${discount}</p>
        <p><strong>Total: PHP ${total}</strong></p>
        <br>
        <p>Thank you for booking with us!</p>
    `;

    return false;
}