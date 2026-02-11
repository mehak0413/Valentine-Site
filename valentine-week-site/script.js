const daysData = [
    {
        day: "Rose Day",
        date: "Feb 7",
        icon: "fa-solid fa-rose",
        message: "Happy Rose Day! 🌹\nMay your life be as beautiful and fragrant as a blooming rose. Sending you a bunch of love!",
        color: "#e63946"
    },
    {
        day: "Propose Day",
        date: "Feb 8",
        icon: "fa-solid fa-gem",
        message: "Happy Propose Day! 💍\nMy heart beats for you. Will you be mine forever?",
        color: "#7209b7"
    },
    {
        day: "Chocolate Day",
        date: "Feb 9",
        icon: "fa-solid fa-cookie-bite", // Cookie bite works for chocolate/sweetness
        message: "Happy Chocolate Day! 🍫\nYou are sweeter than the sweetest chocolate in the world. Love you!",
        color: "#6f1d1b"
    },
    {
        day: "Teddy Day",
        date: "Feb 10",
        icon: "fa-solid fa-paw",
        message: "Happy Teddy Day! 🧸\nSending you a cute teddy to cuddle with when I'm not there. Big hugs!",
        color: "#ffc300"
    },
    {
        day: "Promise Day",
        date: "Feb 11",
        icon: "fa-solid fa-hand-holding-heart",
        message: "Happy Promise Day! 🤞\nI promise to stand by your side, today, tomorrow, and forever.",
        color: "#4361ee"
    },
    {
        day: "Hug Day",
        date: "Feb 12",
        icon: "fa-solid fa-child-reaching", // Represents open arms/hug
        message: "Happy Hug Day! 🤗\nA warm hug to take away all your stress and fill you with my love.",
        color: "#f72585"
    },
    {
        day: "Valentine's Day",
        date: "Feb 14",
        icon: "fa-solid fa-heart",
        message: "Happy Valentine's Day! ❤️\nYou are my sun, my moon, and all my stars. I love you more than words can say.",
        color: "#d90429"
    }
];

const cardsGrid = document.getElementById('cards-grid');
const modal = document.getElementById('message-modal');
const closeBtn = document.querySelector('.close-btn');
const modalTitle = document.getElementById('modal-title');
const modalMessage = document.getElementById('modal-message');
const modalIcon = document.getElementById('modal-icon');

// Render Cards
daysData.forEach((data, index) => {
    const card = document.createElement('div');
    card.classList.add('card');
    card.style.animation = `popIn 0.5s ease backwards`;
    card.style.animationDelay = `${index * 0.15}s`;

    card.innerHTML = `
        <div class="card-icon" style="color: ${data.color}">
            <i class="${data.icon}"></i>
        </div>
        <h3>${data.day}</h3>
        <p>${data.date}</p>
    `;

    card.addEventListener('click', () => {
        openModal(data);
    });

    cardsGrid.appendChild(card);
});
// 🎵 Background Music Control
const music = new Audio("music.mp3");
music.loop = true;

function playMusic() {
    music.play().catch(() => {
        console.log("Autoplay blocked, waiting for user interaction");
    });
}

// Play music on first user click anywhere
document.addEventListener("click", function () {
    playMusic();
}, { once: true });


// Modal Logic
function openModal(data) {
    modalTitle.innerText = data.day;
    modalMessage.innerText = data.message;

    // Set icon color specifically
    modalIcon.innerHTML = `<i class="${data.icon}" style="color: ${data.color}"></i>`;

    modal.style.display = 'flex';
}

function closeModal() {
    modal.style.display = 'none';
}

closeBtn.addEventListener('click', closeModal);

window.addEventListener('click', (e) => {
    if (e.target === modal) {
        closeModal();
    }
});

// Close on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && modal.style.display === 'flex') {
        closeModal();
    }
});

// Floating Hearts Background Logic - Enhanced
function createFloatingHearts() {
    const bgAnimation = document.querySelector('.background-animation');
    // Clear existing hearts if any
    bgAnimation.innerHTML = '';

    // Increased count for better density
    const heartCount = 50;
    const colors = ['#ff4d6d', '#ff758f', '#ffb3c1', '#ffe5ec', '#ff006e', '#8338ec', '#fb5607'];

    for (let i = 0; i < heartCount; i++) {
        const heart = document.createElement('div');
        heart.classList.add('floating-heart');
        heart.innerHTML = '❤️';

        // Randomize
        const randomColor = colors[Math.floor(Math.random() * colors.length)];
        const size = Math.random() * 25 + 15; // 15px to 40px
        const left = Math.random() * 100; // 0 to 100vw
        const duration = Math.random() * 20 + 15; // 15s to 35s (slower, smoother)
        const delay = Math.random() * 20;

        heart.style.left = `${left}%`;
        heart.style.fontSize = `${size}px`;
        heart.style.animation = `float ${duration}s linear infinite`;
        heart.style.animationDelay = `-${delay}s`;
        heart.style.color = randomColor;
        heart.style.textShadow = `0 0 5px ${randomColor}`; // Glow effect
        heart.style.opacity = Math.random() * 0.6 + 0.2;

        bgAnimation.appendChild(heart);
    }
}

// Music Control Logic
const musicBtn = document.getElementById("music-btn");
const bgMusic = document.getElementById("bg-music");
let isPlaying = false;

musicBtn.addEventListener("click", () => {
    if (!isPlaying) {
        bgMusic.currentTime = 0;
        bgMusic.play();
        musicBtn.innerHTML = "⏸ Pause Music";
        isPlaying = true;
    } else {
        bgMusic.pause();
        musicBtn.innerHTML = "▶ Play Music";
        isPlaying = false;
    }
});

document.addEventListener('DOMContentLoaded', createFloatingHearts);
