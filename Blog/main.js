function scrollToContent() {
    document.getElementById("content").scrollIntoView({
        behavior: "smooth"
    });
}

function toggleFAQ(element) {
    let content = element.querySelector(".faq-content");
    content.style.display =
        content.style.display === "block" ? "none" : "block";
}
