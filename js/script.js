const form = document.getElementById("consultationForm");
const messageBox = document.getElementById("formMessage");

if (form && messageBox) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const name = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const room = document.getElementById("roomType").value;

    if (name === "" || email === "" || room === "") {
      messageBox.style.color = "#9b2c2c";
      messageBox.textContent = "Please enter your name, email address, and select a room type.";
      return;
    }

    if (!email.includes("@") || !email.includes(".")) {
      messageBox.style.color = "#9b2c2c";
      messageBox.textContent = "Please enter a valid email address.";
      return;
    }

    messageBox.style.color = "#2f3e36";
    messageBox.textContent = "Thank you, " + name + "! Your " + room + " consultation request has been received.";
    form.reset();
  });
}