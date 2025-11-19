
function validateForm() {
  const name = document.getElementById("Name").value.trim();
  const email = document.getElementById("Email").value.trim();
  const phone = document.getElementById("Phone").value.trim();
  const message = document.getElementById("Message").value.trim();
  const city = document.getElementById("City").value;

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phonePattern = /^(0|\+27)[0-9]{9}$/;

  if (name === "") {
    alert("Please enter your name.");
    return false;
  }

  if (!emailPattern.test(email)) {
    alert("Please enter a valid email address.");
    return false;
  }

  if (!phonePattern.test(phone)) {
    alert("Please enter a valid South African phone number.");
    return false;
  }

  if (message.length < 10) {
    alert("Please enter a message with at least 10 characters.");
    return false;
  }

  if (city === "") {
    alert("Please select your city.");
    return false;
  }

  // Show success popup
  document.getElementById("successPopup").style.display = "flex";
  return false; // Prevent actual submission for demo
}

// Close Success Popup
function closePopup() {
  document.getElementById("successPopup").style.display = "none";
}