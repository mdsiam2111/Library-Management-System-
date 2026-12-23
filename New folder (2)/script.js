
let books = [];

function addBook() {

    let name = document.getElementById("bookName").value;
    let author = document.getElementById("author").value;
    let id = document.getElementById("bookId").value;

    if (name === "" || author === "" || id === "") {
        alert("Please fill all fields!");
        return;
    }

    if (books.some(book => book.id === id)) {
        alert("This Book ID already exists!");
        return;
    }

    books.push({
        id: id,
        name: name,
        author: author,
        issued: false
    });

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
    document.getElementById("bookId").value = "";

    displayBooks();
}

function displayBooks() {

    let list = document.getElementById("bookList");
    let search = document.getElementById("search").value.toLowerCase();

    list.innerHTML = "";

    books.forEach((book, index) => {

        if (
            book.name.toLowerCase().includes(search) ||
            book.author.toLowerCase().includes(search) ||
            book.id.toLowerCase().includes(search)
        ) {

            let row = document.createElement("tr");

            row.innerHTML = `
                <td></td>
                <td></td>
                <td></td>
                <td></td>
                <td></td>
            `;

            row.cells[0].textContent = book.id;
            row.cells[1].textContent = book.name;
            row.cells[2].textContent = book.author;
            row.cells[3].textContent =
                book.issued ? "Issued" : "Available";

            let action = document.createElement("div");

            let issueButton = document.createElement("button");
            issueButton.className = "issue";
            issueButton.textContent =
                book.issued ? "Return" : "Issue";

            issueButton.onclick = function() {
                book.issued = !book.issued;
                displayBooks();
            };

            let deleteButton = document.createElement("button");
            deleteButton.className = "delete";
            deleteButton.textContent = "Delete";

            deleteButton.onclick = function() {
                books.splice(index, 1);
                displayBooks();
            };

            action.append(issueButton, deleteButton);
            row.cells[4].appendChild(action);

            list.appendChild(row);
        }
    });

    document.getElementById("totalBooks").textContent = books.length;

    document.getElementById("issuedBooks").textContent =
        books.filter(book => book.issued).length;

    document.getElementById("availableBooks").textContent =
        books.filter(book => !book.issued).length;
}

displayBooks();
