// Cursor following effect
const cursor = document.querySelector('.cursor');
document.addEventListener('mousemove', (e) => {
    if (cursor) {
        cursor.style.left = e.clientX + 'px';
        cursor.style.top = e.clientY + 'px';
    }
});

// Typing effect for greeting (CUSTOM FOR MAYA 💖)
const greetingText = "Hey Maya 💖 You are my cutiee patootie tottie frootie, happiest birthday to you 🎂";
const greetingElement = document.querySelector('.greeting');
let charIndex = 0;

function typeGreeting() {
    if (charIndex < greetingText.length) {
        greetingElement.textContent += greetingText.charAt(charIndex);
        charIndex++;
        setTimeout(typeGreeting, 80);
    }
}

// Floating elements (hearts & sparkles)
const floatingElements = ['💖', '✨', '🌸', '💫', '💕'];

function createFloating() {
    const element = document.createElement('div');
    element.className = 'floating';
    element.textContent = floatingElements[Math.floor(Math.random() * floatingElements.length)];
    element.style.position = 'fixed';
    element.style.left = Math.random() * 100 + 'vw';
    element.style.top = '100vh';
    element.style.fontSize = (Math.random() * 20 + 20) + 'px';
    element.style.pointerEvents = 'none';

    document.body.appendChild(element);

    gsap.to(element, {
        y: -window.innerHeight - 100,
        x: Math.random() * 100 - 50,
        rotation: Math.random() * 360,
        duration: Math.random() * 5 + 5,
        opacity: 1,
        ease: "none",
        onComplete: () => element.remove()
    });
}

// Initialize animations
window.addEventListener('load', () => {
    // Title animation
    gsap.from('h1', {
        opacity: 0,
        y: -30,
        duration: 1,
        ease: "bounce.out"
    });

    // Button animation
    gsap.from('.cta-button', {
        opacity: 0,
        y: 30,
        duration: 1,
        ease: "back.out"
    });

    // Start typing effect
    typeGreeting();

    // Floating hearts continuously
    setInterval(createFloating, 800);
});

// Button hover + FINAL CLICK ACTION (NO PAGE CHANGE)
document.querySelectorAll('.cta-button').forEach(button => {

    button.addEventListener('mouseenter', () => {
        gsap.to(button, { scale: 1.1, duration: 0.3 });
    });

    button.addEventListener('mouseleave', () => {
        gsap.to(button, { scale: 1, duration: 0.3 });
    });

    // FINAL CLICK (SHOW MESSAGE IN SAME PAGE)
    button.addEventListener('click', () => {
        gsap.to('body', {
            opacity: 0,
            duration: 1,
            onComplete: () => {

                document.body.innerHTML = `
                    <div style="
                        text-align:center;
                        margin-top:100px;
                        font-family:sans-serif;
                        background: linear-gradient(-45deg, #ffe6e6, #e6e6ff, #ffebf5);
                        height:100vh;
                    ">
                        <h1 style="color:#ff69b4;">Happy Birthday Maya 💖</h1>
                        <p style="font-size:22px; margin-top:20px;">
                            You are my cutiee patootie tottie frootie 🎂💕
                        </p>
                    </div>
                `;

                // Fade back in
                gsap.from('body', {
                    opacity: 0,
                    duration: 1
                });
            }
        });
    });

});