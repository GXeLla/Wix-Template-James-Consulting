// on scroll navbar gets new class and removes it
// ქვემოთ სქროლვისას ჰედერს უშლის კლასს აქტივს ზემოთ ასქროლვისას ამატებს

let lastScrollTop = 0;

navbars = document.querySelectorAll(".header");
window.addEventListener("scroll", function () {
  let scrollTop = this.window.pageYOffset || document.documentElement.scrollTop;
  if (scrollTop > lastScrollTop) {
    navbars.forEach((navbar) => navbar.classList.add("active"));
  } else {
    navbars.forEach((navbar) => navbar.classList.remove("active"));
  }
  lastScrollTop = scrollTop;
});

// function for show more hours
// ყველა ელემენტს იღებს რომელსაც კლასი აქვს დისპლეი ნონი და აშორებს მერე ამატებს ღილაკს რომ ტექსტს დაუმატოს დისფლეი ნონი კლასი
document.querySelector(".click-more").addEventListener("click", function () {
  document.querySelectorAll(".display-none").forEach((element) => {
    element.classList.remove("display-none");

    this.classList.add("display-none");
  });
});

// tools tips checkbox ისთვის
function toggleRow(checkbox) {
  checkbox.classList.toggle("checked");
}

function toggleSelectAll() {
  const selectAllCheckbox = document.querySelector("thead .checkbox");
  const rowCheckboxes = document.querySelectorAll("tbody .checkbox");

  selectAllCheckbox.classList.toggle("checked");
  const isChecked = selectAllCheckbox.classList.contains("checked");

  rowCheckboxes.forEach((checkbox) => {
    if (isChecked) {
      checkbox.classList.add("checked");
    } else {
      checkbox.classList.remove("checked");
    }
  });
}

// ლოგ ინ მოდალ ის დაჭერისას გაიხსნას და გაითიშოს

const buttons = document.querySelectorAll(".log-in-btn");
const modal = document.querySelector(".modal-login");

buttons.forEach((button) => {
  button.addEventListener("click", function () {
    if (modal.style.display === "none" || modal.style.display === "") {
      modal.style.display = "flex";
    } else {
      modal.style.display = "none";
    }
  });
});
//
// support modal 
const closeBtnSprt = document.querySelector(".close-btn-sprt");
const support = document.querySelector(".contact-us-modal");
const supportSvg = document.querySelector(".contact-us");

function toggleModalSprt() {
  if (support.style.display === "none" || support.style.display === "") {
    support.style.display = "flex";
    supportSvg.classList.add("display-none");
  } else {
    support.style.display = "none";
    supportSvg.classList.remove("display-none");
  }
}

// X დაჭერის ფუნქცია რო გაითიშოს
function closeModalSprt() {
  support.style.display = "none";
  supportSvg.classList.remove("display-none");
}
//  ღილაკზე დაჭერისას ფუნქცია გააკეთოს
supportSvg.addEventListener("click", toggleModalSprt);
closeBtnSprt.addEventListener("click", closeModalSprt);
// burger

const burger = document.querySelector(".burger");
const burgerMenu = document.querySelector(".burger-modal");
const closeBtn = document.querySelector(".close-btn");

function toggleModal() {
  if (burgerMenu.style.display === "none" || burgerMenu.style.display === "") {
    burgerMenu.style.display = "flex";
    burger.classList.add("display-none");
  } else {
    burgerMenu.style.display = "none";
    burger.classList.remove("display-none");
  }
}

// X დაჭერის ფუნქცია რო გაითიშოს
function closeModal() {
  burgerMenu.style.display = "none";
  burger.classList.remove("display-none");
}
//  ღილაკზე დაჭერისას ფუნქცია გააკეთოს
burger.addEventListener("click", toggleModal);
closeBtn.addEventListener("click", closeModal);

// ------------------------------------------------------------------
// testemonial section slideshow
class TestimonialSlideshow {
  constructor() {
    this.currentSlide = 0;
    this.slides = document.querySelectorAll(".page");
    this.totalSlides = this.slides.length;
    this.dotsContainer = document.getElementById("dots");

    this.init();
  }

  init() {
    this.createDots();
    this.bindEvents();
  }

  createDots() {
    for (let i = 0; i < this.totalSlides; i++) {
      const dot = document.createElement("button");
      dot.classList.add("dot");
      if (i === 0) dot.classList.add("active");
      dot.addEventListener("click", () => this.goToSlide(i));
      this.dotsContainer.appendChild(dot);
    }
  }

  bindEvents() {
    document
      .getElementById("nextBtn")
      .addEventListener("click", () => this.nextSlide());
    document
      .getElementById("backBtn")
      .addEventListener("click", () => this.prevSlide());
  }

  updateSlide() {
    // Prevent updating dot if an animation is still in progress
    if (this.isAnimating) return;

    // Remove active class from all slides
    this.slides.forEach((slide) => slide.classList.remove("active"));

    // Add active class to current slide
    this.slides[this.currentSlide].classList.add("active");

    // Update dots
    const dots = document.querySelectorAll(".dot");
    dots.forEach((dot, index) => {
      if (index === this.currentSlide) {
        dot.classList.add("active");
      } else {
        dot.classList.remove("active");
      }
    });
  }

  nextSlide() {
    this.currentSlide = (this.currentSlide + 1) % this.totalSlides;
    this.updateSlide();
  }

  prevSlide() {
    this.currentSlide =
      (this.currentSlide - 1 + this.totalSlides) % this.totalSlides;
    this.updateSlide();
  }

  goToSlide(index) {
    this.currentSlide = index;
    this.updateSlide();
  }
}

// Initialize the slideshow when the DOM is loaded
document.addEventListener("DOMContentLoaded", () => {
  new TestimonialSlideshow();
});

// -------------------------------

let current = 0;
const slides = document.querySelectorAll(".page");

function showSlide(newIndex, direction) {
  if (newIndex === current) return;

  const currentSlide = slides[current];
  const nextSlide = slides[newIndex];

  // Temporarily set the next slide to visible, but not active
  nextSlide.classList.add("active");
  nextSlide.style.visibility = "hidden"; // Hide it initially
  nextSlide.style.opacity = 0; // Make it invisible initially

  let inAnim, outAnim;

  // Set the initial off-screen position of the next slide
  if (direction === "left") {
    nextSlide.style.transform = "translateX(100%)"; // Start off-screen (right)
    inAnim = "leftSwipeIn 1.5s ease-in-out forwards";
    outAnim = "leftSwipeOut 1.5s ease-in-out forwards";
  } else {
    nextSlide.style.transform = "translateX(-100%)"; // Start off-screen (left)
    inAnim = "rightSwipeIn 1.5s ease-in-out forwards";
    outAnim = "rightSwipeOut 1.5s ease-in-out forwards";
  }

  // Apply the animations
  currentSlide.style.animation = outAnim;
  nextSlide.style.animation = inAnim;

  // After a small delay, make the next slide visible and start the animation
  setTimeout(() => {
    nextSlide.style.visibility = "visible"; // Make it visible
    nextSlide.style.opacity = 1; // Fade it in
  }, 50); // Delay before starting the transition

  // Handle animation completion
  nextSlide.addEventListener("animationend", function handler() {
    currentSlide.classList.remove("active");
    currentSlide.style.opacity = 0; // Hide it after animation
    nextSlide.style.animation = ""; // Reset animation
    nextSlide.style.transform = ""; // Reset position
    current = newIndex; // Update current index

    // After the animation ends, hide the current slide completely
    setTimeout(() => {
      currentSlide.style.visibility = "hidden"; // Hide the current slide
      currentSlide.style.opacity = 0; // Make it invisible
    }, 500); // 500ms = duration of the animation

    nextSlide.removeEventListener("animationend", handler);
  });
}

function nextSlide() {
  const nextIndex = (current + 1) % slides.length;
  showSlide(nextIndex, "left"); // move current left, next in from right
}

function backSlide() {
  const prevIndex = (current - 1 + slides.length) % slides.length;
  showSlide(prevIndex, "right"); // move current right, next in from left
}

// Init: hide all slides except first
slides.forEach((slide, index) => {
  if (index !== 0) {
    slide.style.visibility = "hidden"; // Hide other slides
    slide.style.opacity = 0; // Make other slides invisible
  }
});

// Automatically go to next slide every 5 seconds
setInterval(nextSlide, 5000); // 5000ms = 5 seconds
