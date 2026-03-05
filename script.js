const form = document.getElementById("feedbackForm");
const list = document.getElementById("feedbackList");

form.addEventListener("submit", function(e){

e.preventDefault();

let title = document.getElementById("title").value;
let message = document.getElementById("message").value;
let category = document.getElementById("category").value;
let rating = document.getElementById("rating").value;

let card = document.createElement("div");

card.classList.add("feedback-card");

card.innerHTML = `
<h3>${title}</h3>
<p>${message}</p>
<p><b>Category:</b> ${category}</p>
<p><b>Rating:</b> ${"⭐".repeat(rating)}</p>
`;

list.prepend(card);

form.reset();

});