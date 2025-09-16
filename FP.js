  const form = document.getElementById("appointmentForm");
  const confirmation = document.getElementById("confirmation");

  form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("name").value;
    const doctor = document.getElementById("doctor").value;
    const date = document.getElementById("date").value;
    const time = document.getElementById("time").value;

    confirmation.style.display = "block";
    confirmation.innerHTML = `
      <strong>Appointment Confirmed!</strong><br>
      Patient: ${name} <br>
      Doctor: ${doctor} <br>
      Date: ${date} <br>
      Time: ${time}
    `;

    form.reset();
  });