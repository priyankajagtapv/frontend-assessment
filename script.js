
// Email validation
const signup = document.getElementById("signup");
const email = document.getElementById("email");
const message = document.getElementById("message");

signup.addEventListener("submit", function(event) {
  event.preventDefault();

  const emailValue = email.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  if (!emailPattern.test(emailValue)) {
    message.textContent = "Please enter a valid work email address.";
    message.style.color = "#c44b42";
    email.setAttribute("aria-invalid", "true");
    return;
  }

  email.removeAttribute("aria-invalid");
  message.textContent = "Email Sent!";
  message.style.color = "#27815d";
});

email.addEventListener("input", function() {
  message.textContent = "";
  email.removeAttribute("aria-invalid");
});


const cards = document.querySelectorAll(".bank-card");
const features = document.querySelectorAll(".feature");

let activeCard = 0;

function updateCards(index) {
  activeCard = index;

  cards.forEach((card, i) => {
    const position = (i - index + 3) % 3;

    if (position === 0) {
      card.style.transform = "translateY(-15px) rotate(-5deg)";
      card.style.zIndex = "3";
      card.style.opacity = "1";
    } else if (position === 1) {
      card.style.transform = "translate(25px,10px) rotate(9deg) scale(.88)";
      card.style.zIndex = "2";
      card.style.opacity = ".75";
    } else {
      card.style.transform = "translate(-25px,10px) rotate(-13deg) scale(.88)";
      card.style.zIndex = "1";
      card.style.opacity = ".75";
    }
  });

  features.forEach((feature, i) => {
    feature.classList.toggle("active", i === index);
  });
}

features.forEach((feature, index) => {
  feature.addEventListener("click", () => {
    updateCards(index);
  });
});

updateCards(0);


const cardStack = document.querySelector(".card-stack");
let cardTimer = setInterval(() => {
  updateCards((activeCard + 1) % 3);
}, 3500);

cardStack.addEventListener("mouseenter", () => {
  clearInterval(cardTimer);
});

cardStack.addEventListener("mouseleave", () => {
  clearInterval(cardTimer);
  cardTimer = setInterval(() => {
    updateCards((activeCard + 1) % 3);
  }, 3500);
});


const testimonials = [
  {
    quote: "“Month-end is finally simple.”",
    author: "Printing business"
  },
  {
    quote: "“I stopped chasing people for receipts.”",
    author: "Design studio"
  },
  {
    quote: "“Every branch finally has its own budget.”",
    author: "Media Agency"
  }
];

let currentSlide = 0;

const quote = document.getElementById("quote");
const author = document.getElementById("author");
const slideCount = document.getElementById("slide-count");

function showSlide(index) {
  currentSlide =
    (index + testimonials.length) % testimonials.length;

  quote.textContent = testimonials[currentSlide].quote;
  author.textContent = testimonials[currentSlide].author;

  slideCount.textContent =
    `0${currentSlide + 1} / 0${testimonials.length}`;
}

document.getElementById("next").addEventListener("click", () => {
  showSlide(currentSlide + 1);
});

document.getElementById("prev").addEventListener("click", () => {
  showSlide(currentSlide - 1);
});


let touchStart = 0;

const quoteBox = document.querySelector(".quote-box");

quoteBox.addEventListener("touchstart", event => {
  touchStart = event.changedTouches[0].screenX;
}, { passive: true });

quoteBox.addEventListener("touchend", event => {
  const touchEnd = event.changedTouches[0].screenX;
  const difference = touchStart - touchEnd;

  if (Math.abs(difference) > 40) {
    showSlide(currentSlide + (difference > 0 ? 1 : -1));
  }
}, { passive: true });

showSlide(0);
