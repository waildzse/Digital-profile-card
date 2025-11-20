document.addEventListener('DOMContentLoaded', () => {

    // 1. HACKER TEXT SCRAMBLE
    const textElement = document.getElementById('typewriter');
    const phrases = [
        "Crafting digital experiences...",
        "Dominating virtual worlds...",
        "Full-Stack Developer",
        "Game Dev Enthusiast",
        "Tech Explorer"
    ];
    const chars = '!<>-_\\/[]{}—=+*^?#________'; 
    
    class TextScramble {
        constructor(el) { this.el = el; this.update = this.update.bind(this); }
        setText(newText) {
            const oldText = this.el.innerText;
            const length = Math.max(oldText.length, newText.length);
            const promise = new Promise((resolve) => this.resolve = resolve);
            this.queue = [];
            for (let i = 0; i < length; i++) {
                const from = oldText[i] || '';
                const to = newText[i] || '';
                const start = Math.floor(Math.random() * 40);
                const end = start + Math.floor(Math.random() * 40);
                this.queue.push({ from, to, start, end });
            }
            cancelAnimationFrame(this.frameRequest);
            this.frame = 0;
            this.update();
            return promise;
        }
        update() {
            let output = '';
            let complete = 0;
            for (let i = 0, n = this.queue.length; i < n; i++) {
                let { from, to, start, end, char } = this.queue[i];
                if (this.frame >= end) {
                    complete++;
                    output += to;
                } else if (this.frame >= start) {
                    if (!char || Math.random() < 0.28) {
                        char = this.randomChar();
                        this.queue[i].char = char;
                    }
                    output += `<span class="dud">${char}</span>`;
                } else {
                    output += from;
                }
            }
            this.el.innerHTML = output;
            if (complete === this.queue.length) { this.resolve(); } 
            else { this.frameRequest = requestAnimationFrame(this.update); this.frame++; }
        }
        randomChar() { return chars[Math.floor(Math.random() * chars.length)]; }
    }

    const fx = new TextScramble(textElement);
    let counter = 0;
    const nextPhrase = () => {
        fx.setText(phrases[counter]).then(() => { setTimeout(nextPhrase, 3000); });
        counter = (counter + 1) % phrases.length;
    };
    nextPhrase();

    // 2. MOUSE TRACKING (Tilt & Parallax)
    const card = document.getElementById('tilt-card');
    const imgWrapper = document.getElementById('profile-tracker');
    let mouseX = 0, mouseY = 0, cardRotX = 0, cardRotY = 0, imgX = 0, imgY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateUI() {
        if (window.innerWidth > 950) {
            const centerX = window.innerWidth / 2;
            const centerY = window.innerHeight / 2;
            
            // Card Tilt
            const targetRotY = ((mouseX - centerX) / centerX) * 5; // Increased slightly
            const targetRotX = -((mouseY - centerY) / centerY) * 5;
            
            cardRotX += (targetRotY - cardRotX) * 0.1;
            cardRotY += (targetRotX - cardRotY) * 0.1;
            
            card.style.transform = `rotateX(${cardRotY}deg) rotateY(${cardRotX}deg)`;

            // Image Parallax
            const targetImgX = (mouseX - centerX) / 35;
            const targetImgY = (mouseY - centerY) / 35;
            imgX += (targetImgX - imgX) * 0.08;
            imgY += (targetImgY - imgY) * 0.08;
            imgWrapper.style.transform = `translate(${imgX}px, ${imgY}px)`;
        }
        requestAnimationFrame(animateUI);
    }
    animateUI();

    // 3. 3D SPACE WARP
    const canvas = document.getElementById('space-canvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth; canvas.height = window.innerHeight;
    const stars = [];
    const centerX = canvas.width / 2;
    const centerY = canvas.height / 2;

    class Star {
        constructor() {
            this.x = (Math.random() - 0.5) * canvas.width * 2; 
            this.y = (Math.random() - 0.5) * canvas.height * 2;
            this.z = Math.random() * canvas.width; 
        }
        update() {
            this.z = this.z - 6; 
            if (this.z <= 0) {
                this.z = canvas.width;
                this.x = (Math.random() - 0.5) * canvas.width * 2;
                this.y = (Math.random() - 0.5) * canvas.height * 2;
            }
        }
        draw() {
            let x = (this.x / this.z) * canvas.width + centerX;
            let y = (this.y / this.z) * canvas.height + centerY;
            let radius = (1 - this.z / canvas.width) * 3;

            if(radius < 0) radius = 0;

            ctx.beginPath();
            ctx.fillStyle = `rgba(255, 0, 0, ${1 - this.z / canvas.width})`; 
            ctx.arc(x, y, radius, 0, Math.PI * 2);
            ctx.fill();
        }
    }
    for (let i = 0; i < 400; i++) stars.push(new Star());
    
    function animateSpace() {
        ctx.fillStyle = "rgba(0, 0, 0, 0.3)";
        ctx.fillRect(0, 0, canvas.width, canvas.height);
        stars.forEach(star => { star.update(); star.draw(); });
        requestAnimationFrame(animateSpace);
    }
    window.addEventListener('resize', () => { 
        canvas.width = window.innerWidth; 
        canvas.height = window.innerHeight; 
    });
    animateSpace();
});

// 4. COPY TO CLIPBOARD
function copyToClipboard(text, element) {
    navigator.clipboard.writeText(text).then(() => {
        const textSpan = element.querySelector('.btn-text');
        const originalText = textSpan.innerText;
        element.classList.add('copied');
        textSpan.innerText = "Copied!";
        setTimeout(() => {
            element.classList.remove('copied');
            textSpan.innerText = originalText;
        }, 2000);
    }).catch(err => console.error('Failed to copy', err));
}