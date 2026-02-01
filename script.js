// Single-page app logic: Show/hide scenes
function showScene(sceneId) {
    document.querySelectorAll('.scene').forEach(scene => scene.classList.remove('active'));
    document.getElementById(sceneId).classList.add('active');
}

// Scene 1: Confession Logic
let noClicks = 0;
const yesBtn = document.getElementById('yes-btn');
const noBtn = document.getElementById('no-btn');
const header = document.getElementById('confession-header');
const sadChar = document.getElementById('sad-char');

noBtn.addEventListener('click', () => {
    noClicks++;
    header.textContent = 'BENERAN GAMAU?';
    sadChar.style.display = 'block';
    // Scale buttons: Yes grows, No shrinks
    const scaleYes = 1 + (noClicks * 0.2);
    const scaleNo = 1 - (noClicks * 0.1);
    yesBtn.style.transform = `scale(${Math.min(scaleYes, 5)})`; // Cap at 5x
    noBtn.style.transform = `scale(${Math.max(scaleNo, 0.1)})`; // Min at 0.1x
    // If Yes is huge, clicking it goes to next
    if (scaleYes >= 5) {
        yesBtn.addEventListener('click', () => showScene('scene2'), { once: true });
    }
});

yesBtn.addEventListener('click', () => {
    if (noClicks === 0) showScene('scene2'); // Direct click
});

// Scene 2: Surprise
document.getElementById('letter').addEventListener('click', () => showScene('scene3'));

// Scene 3: Cinnamoroll
document.getElementById('bubble').addEventListener('click', () => showScene('scene4'));

// Scene 4: Love Letter Animation
const lines = document.querySelectorAll('.line');
lines.forEach((line, index) => {
    setTimeout(() => {
        line.style.animationDelay = `${index * 0.5}s`; // Stagger fade-in
    }, 100);
});

document.getElementById('next-btn').addEventListener('click', () => showScene('scene5'));

// Initial load: Show Scene 1
showScene('scene1');