// Fetch library data from server when page loads
function retrieveLibraryData() {
    fetch("/get-books")
        .then(response => response.json())
        .then(libraryData => {
            createLibraryTable(libraryData);
        })
        .catch(error => console.error("Error fetching library data:", error));
}

// Function to create table dynamically
function createLibraryTable(libraryData) {
    let tableHTML = "";

    for (let i = 0; i < libraryData.length; i++) {
        tableHTML += "<tr>";
        tableHTML += `<td>${libraryData[i].bookTitle}</td>`;
        tableHTML += `<td>${libraryData[i].author}</td>`;
        tableHTML += `<td>${libraryData[i].publisher}</td>`;
        tableHTML += `<td>${libraryData[i].yearPublished}</td>`;
        tableHTML += `<td>${libraryData[i].isbn}</td>`;
        // Add Delete button column
        tableHTML += `<td><button class="delete-button" data-id="${libraryData[i].ID}">Delete</button></td>`;
        tableHTML += "</tr>";
    }

    const tableObject = document.getElementById("libraryTable");
    tableObject.innerHTML = tableHTML;

    // Activate delete buttons after table is rendered
    activateDelete();
}

// Add click event listeners to Delete buttons
function activateDelete() {
    const deleteButtons = document.querySelectorAll(".delete-button");

    deleteButtons.forEach(button => {
        button.addEventListener("click", function () {
            const deleteID = this.getAttribute("data-id");
            handleDelete(deleteID);
        });
    });
}

// Send DELETE request to server
function handleDelete(deleteID) {
    fetch("/delete-record", {
        method: "DELETE",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({ id: deleteID })
    })
        .then(response => response.json())
        .then(data => {
            if (data.success) {
                retrieveLibraryData(); // Refresh table after deletion
            } else {
                alert("Error deleting record: " + data.message);
            }
        })
        .catch(err => {
            console.error("Network error:", err);
            alert("Network error: " + err);
        });
}

// Initialize table on page load
document.addEventListener("DOMContentLoaded", () => {
    retrieveLibraryData();
});
