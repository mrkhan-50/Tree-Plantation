document.getElementById("registrationForm").addEventListener("submit", async function (e) {
    e.preventDefault();

    // Get input values
    const userData = {
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value,
        campaign: document.getElementById("campaign").value,
        date: document.getElementById("date").value
    };

    try {
        // Send data to backend
        const response = await fetch("http://localhost:5000/register", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(userData)
        });

        // If response saved successfully
        if (response.ok) {
            // Redirect to response.html page
            window.location.assign("response.html");
        } else {
            alert("❌ Failed to save data on server.");
        }

    } catch (error) {
        alert("⚠ Server is not running or not responding.");
    }
});
