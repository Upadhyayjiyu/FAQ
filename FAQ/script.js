// FAQ toggle functionality
const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach((question) => {
  question.addEventListener("click", () => {
    const answer = question.nextElementSibling;
    const span = question.querySelector("span");

    // Toggle visibility
    if (answer.style.display === "block") {
      answer.style.display = "none";
      span.textContent = "+";
    } else {
      answer.style.display = "block";
      span.textContent = "−";
    }
  });
});
