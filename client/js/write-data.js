//Create a listener that waits for user to enter submit button
//Submit Library books
const submitButton = document.getElementById("data-submit");
submitButton.addEventListener("click", function(event) {
    event.preventDefault(); // stop page from refreshing

    // Get values from input fields
    const bookData = {
        title: document.getElementById("bookTitle").value,
        author: document.getElementById("author").value,
        publisher: document.getElementById("publisher").value,
        yearPublished: document.getElementById("yearPublished").value,
        isbn: document.getElementById("isbn").value
    };

    // Simple validation
    if (!bookData.title || !bookData.author) {
        alert("Please enter at least the book title and author.");
        return;
    }

    // Send data to the server using fetch
    fetch("/submit-book", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(bookData)
    })
    .then(response => response.json())
    .then(data => {
        alert("Book submitted successfully!");
        console.log("Server Response:", data);
    })
    .catch(error => {
        console.error("Error:", error);
        alert("There was an error submitting the book.");
    });
});

//Clear button logic
const clearButton = document.getElementById("data-clear");
clearButton.addEventListener("click", function(event) {
    document.getElementById("bookTitle").value = "";
    document.getElementById("author").value = "";
    document.getElementById("publisher").value = "";
    document.getElementById("yearPublished").value = "";
    document.getElementById("isbn").value = "";
});
