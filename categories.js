document.addEventListener("DOMContentLoaded", () => {
  const container = document.querySelector(".container");

  // Book Data
  const books = [
    { title: "Bestseller In Romance", price: 299, img: "all-images/Catalog/book0.png" },
    { title: "The Spanish Love Deception", price: 320, img: "all-images/Catalog/The Spanish Love Deception.jpg" },
    { title: "The Love Hypothesis", price: 280, img: "all-images/Catalog/The Love Hypothesis.jpg" },
    { title: "Love On The Brain", price: 310, img: "all-images/Catalog/Love On The Brain.jpg" },
    { title: "November 9", price: 220, img: "all-images/Catalog/November 9.jpg" },
    { title: "Meant To Be", price: 350, img: "all-images/Catalog/Meant To Be.jpg" },
    { title: "The Seven Husbands of Evelyn Hugo", price: 400, img: "all-images/Catalog/The Seeven Husbands of Evelyn Hugo.jpg" },
    { title: "My Fault", price: 270, img: "all-images/Catalog/My Fault.jpg" },
    { title: "The Summer I Turned Pretty", price: 330, img: "all-images/Catalog/The Summer I Turned Pretty.jpg" },
    { title: "Book Lovers", price: 299, img: "all-images/Catalog/Book Lovers.jpg" },
  ];

  // Create book cards
  books.forEach(book => {
    const card = document.createElement("div");
    card.classList.add("book-card");
    card.innerHTML = `
      <img src="${book.img}" alt="${book.title}">
      <h3>${book.title}</h3>
      <p class="price">₹${book.price}</p>
      <button class="buy-button">Buy Now</button>
    `;
    container.appendChild(card);

    // Buy Now handler
    card.querySelector(".buy-button").addEventListener("click", () => {
      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      const existing = cart.find(item => item.name === book.title);
      if (existing) {
        existing.quantity += 1;
      } else {
        cart.push({ name: book.title, img: book.img, price: book.price, quantity: 1 });
      }

      localStorage.setItem("cart", JSON.stringify(cart));
      window.location.href = "cart.html";
    });
  });
});
