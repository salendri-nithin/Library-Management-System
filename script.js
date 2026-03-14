let searchInput = document.getElementById("searchInput");
let searchResults = document.getElementById("searchResults");
let spinner = document.getElementById("spinner");

function createAndAppendBook(book) {

    let bookContainer = document.createElement("div");
    bookContainer.classList.add("book-item");

    let image = document.createElement("img");
    image.src = book.imageLink;
    image.classList.add("book-img");

    let author = document.createElement("p");
    author.textContent = book.author;
    author.classList.add("author");

    bookContainer.appendChild(image);
    bookContainer.appendChild(author);

    searchResults.appendChild(bookContainer);
}

function displayResults(data) {

    spinner.classList.add("d-none");
    searchResults.innerHTML = "";

    let results = data.search_results;

    if (results.length === 0) {
        searchResults.textContent = "No results found";
    } else {
        for (let book of results) {
            createAndAppendBook(book);
        }
    }
}

function searchBooks(event) {

    if (event.key === "Enter") {

        spinner.classList.remove("d-none");
        searchResults.innerHTML = "";

        let title = searchInput.value;

        let url = "https://apis.ccbp.in/book-store?title=" + title;

        fetch(url)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                displayResults(data);
            });
    }
}

searchInput.addEventListener("keydown", searchBooks);