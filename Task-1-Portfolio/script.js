document.getElementById("contactForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let isValid = true;

    // Get values
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("message").value.trim();

    // Clear errors
    document.getElementById("nameError").textContent = "";
    document.getElementById("emailError").textContent = "";
    document.getElementById("messageError").textContent = "";

    // Validation
    if (name === "") {
        document.getElementById("nameError").textContent = "Name is required";
        isValid = false;
    }

    if (email === "") {
        document.getElementById("emailError").textContent = "Email is required";
        isValid = false;
    }

    if (message === "") {
        document.getElementById("messageError").textContent = "Message is required";
        isValid = false;
    }

    if (isValid) {
        alert("Message sent successfully!");
        this.reset();
    }
});
