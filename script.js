// =====================
// DATA
// =====================

const myLibrary = [];

// =====================
// CONSTRUCTOR
// =====================

function Book(title, author, pages, read) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.read = read;
}

// Prototype method
Book.prototype.toggleRead = function () {
  this.read = !this.read;
};

// =====================
// LIBRARY FUNCTIONS
// =====================

function addBookToLibrary(title, author, pages, read) {
  const newBook = new Book(title, author, pages, read);
  myLibrary.push(newBook);
  displayBooks();
}

function removeBook(id) {
  const index = myLibrary.findIndex(book => book.id === id);
  myLibrary.splice(index, 1);
  displayBooks();
}

// =====================
// DISPLAY
// =====================

const libraryDiv = document.getElementById("library");

function displayBooks() {
  libraryDiv.innerHTML = "";

  myLibrary.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.dataset.id = book.id;

    card.innerHTML = `
      <h3>${book.title}</h3>
      <p><strong>Author:</strong> ${book.author}</p>
      <p><strong>Pages:</strong> ${book.pages}</p>
      <p class="${book.read ? "read" : "not-read"}">
        ${book.read ? "Read" : "Not read"}
      </p>
    `;

    const toggleBtn = document.createElement("button");
    toggleBtn.textContent = "Toggle Read";
    toggleBtn.addEventListener("click", () => {
      book.toggleRead();
      displayBooks();
    });

    const removeBtn = document.createElement("button");
    removeBtn.textContent = "Remove";
    removeBtn.addEventListener("click", () => {
      removeBook(book.id);
    });

    card.append(toggleBtn, removeBtn);
    libraryDiv.appendChild(card);
  });
}

// =====================
// FORM / MODAL
// =====================

const dialog = document.getElementById("book-dialog");
const newBookBtn = document.getElementById("new-book-btn");
const closeDialogBtn = document.getElementById("close-dialog");
const form = document.getElementById("book-form");

newBookBtn.addEventListener("click", () => dialog.showModal());
closeDialogBtn.addEventListener("click", () => dialog.close());

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const author = document.getElementById("author").value;
  const pages = document.getElementById("pages").value;
  const read = document.getElementById("read").checked;

  addBookToLibrary(title, author, pages, read);

  form.reset();
  dialog.close();
});

// =====================
// INITIAL BOOKS
// =====================

addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 295, false);
addBookToLibrary("1984", "George Orwell", 328, true);
