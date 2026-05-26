const quotes = [
  {
    text: "Success is not final, failure is not fatal: it is the courage to continue that counts.",
    author: "Winston Churchill"
  },
  {
    text: "The only way to do great work is to love what you do.",
    author: "Steve Jobs"
  },
  {
    text: "Believe you can and you're halfway there.",
    author: "Theodore Roosevelt"
  },
  {
    text: "It always seems impossible until it's done.",
    author: "Nelson Mandela"
  },
  {
    text: "Do one thing every day that scares you.",
    author: "Eleanor Roosevelt"
  },
  {
    text: "Innovation distinguishes between a leader and a follower.",
    author: "Steve Jobs"
  }
];

const quoteElement = document.getElementById("quote");
const authorElement = document.querySelector(".quote-author");
const generateButton = document.getElementById("generate-btn");

function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

function displayQuote() {
  const currentQuote = getRandomQuote();
  quoteElement.textContent = currentQuote.text;
  authorElement.textContent = currentQuote.author;
}

window.addEventListener("DOMContentLoaded", displayQuote);

generateButton.addEventListener("click", displayQuote);
