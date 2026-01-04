// 1. Navigation Logic
function showPage(pageId) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => page.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
}

// 2. Logic: Open Sections with Music
function openLetter() {
    startMusic('slow-vibes.mp3');
    showPage('letter-page');
}

function openMemories() {
    startMusic('birthday.mp3'); 
    showPage('memories-page');
}

// 3. Music Control
function startMusic(trackName) {
    const song = document.getElementById("bg-music");
    if (trackName && !song.src.includes(trackName)) {
        song.src = trackName;
        song.load();
    }
    song.play().catch(() => console.log("User interaction needed"));
}

// 4. Image Zoom Logic
function zoomImg(element) {
    document.querySelectorAll('.photo-slot img').forEach(img => {
        if (img !== element) img.classList.remove('zoomed');
    });
    element.classList.toggle('zoomed');
}

// 5. Cake Cutting Logic
function cutCake() {
    const knife = document.getElementById('cake-knife');
    const flame = document.getElementById('cake-flame');
    const instruction = document.getElementById('cake-instruction');

    knife.classList.add('cut-animation');
    
    setTimeout(() => {
        flame.style.display = 'none';
        // Updated to be romantic
        instruction.innerHTML = "HAPPY BIRTHDAY BHUMIKAA! ❤️🌹";
        startMusic('party-track.mp3');
        createConfetti();
    }, 500);
}

// 6. Confetti Celebration (Changed to Hearts for Romance)
function createConfetti() {
    const hearts = ["❤️", "💖", "🌹", "✨", "💕"];
    for (let i = 0; i < 50; i++) {
        const conf = document.createElement('div');
        conf.innerText = hearts[Math.floor(Math.random() * hearts.length)];
        conf.style.position = "fixed";
        conf.style.left = Math.random() * 100 + "vw";
        conf.style.top = "-5vh";
        conf.style.fontSize = "24px";
        conf.style.transition = `transform ${Math.random() * 3 + 2}s linear`;
        document.body.appendChild(conf);
        setTimeout(() => {
            conf.style.transform = `translateY(110vh) rotate(${Math.random() * 360}deg)`;
        }, 100);
        setTimeout(() => conf.remove(), 5000);
    }
}

// 7. Countdown Logic
const bdayDate = new Date("Jan 04, 2026 00:00:00").getTime();
setInterval(() => {
    const now = new Date().getTime();
    const diff = bdayDate - now;
    if (diff <= 0) {
        document.getElementById("timer").innerHTML = "HAPPY BIRTHDAY BHUMIKAA! 🎉";
        return;
    }
    const d = Math.floor(diff / (1000 * 60 * 60 * 24));
    const h = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const m = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const s = Math.floor((diff % (1000 * 60)) / 1000);
    document.getElementById("timer").innerHTML = `${d}d ${h}h ${m}m ${s}s`;
}, 1000);