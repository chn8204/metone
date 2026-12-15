
// Welcome Message
function welcomeMessage() {
    alert("Welcome to Cat World! 🐱❤️");
}

// Random Cat Fact
function showCatFact() {
    let facts = [
        "Cats sleep for around 12-16 hours a day!",
        "Cats have excellent night vision.",
        "Every cat has a unique nose print.",
        "Cats use their tails to communicate.",
        "A group of cats is called a clowder."
    ];

    let random = Math.floor(Math.random() * facts.length);

    document.getElementById("catFact").innerHTML = facts[random];
}

// Change Background Color
function changeColor() {
    let colors = ["#fff8f0", "#ffe4e1", "#f0e6ff", "#e6f7ff"];

    let random = Math.floor(Math.random() * colors.length);

    document.body.style.backgroundColor = colors[random];
}
