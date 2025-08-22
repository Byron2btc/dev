const cardInfo = [
    {
    image: "https://via.placeholder.com/120/ff7f7f/ffffff",
    description: "Innovative web developer focused on performance.",
    color: "#ff7f7f"
    },
    {
    image: "https://via.placeholder.com/120/7fbfff/ffffff",
    description: "Creative UI/UX designer with a passion for detail.",
    color: "#7fbfff"
    },
    {
    image: "https://via.placeholder.com/120/7fff7f/ffffff",
    description: "Full-stack engineer who loves problem solving.",
    color: "#7fff7f"
    }
];

let currentIndex = 0; 

function changeCard() {
    currentIndex++;
    if (currentIndex >= cardInfo.length) {
    currentIndex = 0;
    }

    const card = document.getElementById("profileCard");
    const img = document.getElementById("profileImage");
    const desc = document.getElementById("description");

    card.style.backgroundColor = cardInfo[currentIndex].color;
    img.src = cardInfo[currentIndex].image;
    desc.textContent = cardInfo[currentIndex].description;
}