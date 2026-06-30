const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", function(e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const message = document.getElementById("message").value.trim();

        // Validation
        if (name === "" || email === "" || message === "") {
            alert("Please fill in all fields.");
            return;
        }

        // Email Validation
        const emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

        if (!email.match(emailPattern)) {
            alert("Please enter a valid email address.");
            return;
        }

        // Get previous submissions
        let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

        // Create object
        const contact = {
            name: name,
            email: email,
            message: message
        };

        // Add new contact
        contacts.push(contact);

        // Save to LocalStorage
        localStorage.setItem("contacts", JSON.stringify(contacts));

        alert("Form Submitted Successfully!");

        form.reset();

    });

}
const tableBody = document.querySelector("#submissionTable tbody");

if (tableBody) {

    let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

    if (contacts.length === 0) {

        tableBody.innerHTML = `
            <tr>
                <td colspan="3" style="text-align:center;">
                    No submissions found.
                </td>
            </tr>
        `;

    } else {

        contacts.forEach(contact => {

            tableBody.innerHTML += `
                <tr>
                    <td>${contact.name}</td>
                    <td>${contact.email}</td>
                    <td>${contact.message}</td>
                </tr>
            `;

        });

    }

}