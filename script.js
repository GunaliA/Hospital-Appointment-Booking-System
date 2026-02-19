document.getElementById("appointmentForm").addEventListener("submit", function(e) {
    e.preventDefault();

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let phone = document.getElementById("phone").value;
    let doctor = document.getElementById("doctor").value;
    let date = document.getElementById("date").value;
    let time = document.getElementById("time").value;

    let appointmentDetails = `
        <li>
            <strong>${name}</strong> booked with ${doctor} on ${date} at ${time}
        </li>
    `;

    document.getElementById("appointments").innerHTML += appointmentDetails;

    alert("Appointment Booked Successfully!");

    document.getElementById("appointmentForm").reset();
});