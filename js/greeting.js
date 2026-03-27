const canvas = document.getElementById('backgroundCanvas');
// Allow transparency for the background image
const ctx = canvas.getContext('2d');

let width, height;

// Handle resizing window seamlessly
function resize() {
    width = window.innerWidth;
    height = window.innerHeight;
    canvas.width = width;
    canvas.height = height;
}

window.addEventListener('resize', resize);
resize();

class Particle {
    constructor(x, y) {
        this.x = x;
        this.y = y;

        // Random outward explosion angle and velocity
        const angle = Math.random() * Math.PI * 2;
        const velocity = Math.random() * 5 + 2; // Speed from 2 to 7
        this.vx = Math.cos(angle) * velocity;
        this.vy = Math.sin(angle) * velocity;

        // Random particle variations
        this.size = Math.random() * 8 + 6; // Sizes from 6 to 14
        this.angle = Math.random() * Math.PI * 2;
        this.spin = (Math.random() - 0.5) * 0.25; // Rotates slightly
        this.friction = 0.95; // Gradually slows down over time

        // Nice gradient colour palette matching the page
        const colors = ['#6366f1', '#a855f7', '#ec4899', '#38bdf8', '#fbbf24', '#ffffff'];
        this.color = colors[Math.floor(Math.random() * colors.length)];

        this.alpha = 1;
        this.decay = Math.random() * 0.02 + 0.01; // Fade out duration
    }

    update() {
        // Friction dampens velocities simulating resistance
        this.vx *= this.friction;
        this.vy *= this.friction;

        // Position update and rotation
        this.x += this.vx;
        this.y += this.vy;
        this.angle += this.spin;
        this.alpha -= this.decay;

        // Slightly shrink particle size over time
        this.size *= 0.99;
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle); // Rotate to desired angle
        ctx.globalAlpha = Math.max(0, this.alpha);
        ctx.fillStyle = this.color;

        // Draw the main rotating block / dot
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);

        // Draw glow logic 
        ctx.shadowBlur = 15;
        ctx.shadowColor = this.color;
        // Drawing slightly again triggers the glow more distinctly
        ctx.fillRect(-this.size / 2, -this.size / 2, this.size, this.size);

        ctx.restore();
    }
}

let particles = [];

// Helper function to burst particles
function createParticles(x, y, amount) {
    for (let i = 0; i < amount; i++) {
        particles.push(new Particle(x, y));
    }
}

// Track pointer states
let isPointerDown = false;
let lastX = 0, lastY = 0;

// Setup Event Listeners for Particle Interaction
window.addEventListener('pointerdown', (e) => {
    isPointerDown = true;
    lastX = e.clientX;
    lastY = e.clientY;
    // Massive burst on initial click
    createParticles(e.clientX, e.clientY, 20);
});

window.addEventListener('pointermove', (e) => {
    if (isPointerDown) {
        // Only generate new particles if pointer traveled far enough to avoid lag
        const dist = Math.hypot(e.clientX - lastX, e.clientY - lastY);
        if (dist > 15) {
            createParticles(e.clientX, e.clientY, 5);
            lastX = e.clientX;
            lastY = e.clientY;
        }
    }
});

window.addEventListener('pointerup', () => {
    isPointerDown = false;
});

// Disable passive touch move to prevent native zoom or pan
window.addEventListener('touchmove', (e) => {
    e.preventDefault();
}, { passive: false });

// Main Animation Loop
function animate() {
    // Clear the canvas to let the CSS background show through
    ctx.clearRect(0, 0, width, height);

    // Draw all active particles
    for (let i = particles.length - 1; i >= 0; i--) {
        let p = particles[i];
        p.update();
        if (p.alpha <= 0) {
            particles.splice(i, 1); // Clean up dead particles
        } else {
            p.draw(ctx);
        }
    }

    requestAnimationFrame(animate); // Keep the loop going 60 FPS typically
}

// Spark up the animation entirely
animate();


/* == FORM HANDLING == */
const form = document.getElementById('nameForm');
const card = document.getElementById('greetingCard');
const mainTitle = document.getElementById('mainTitle');
const subText = document.getElementById('subText');

form.addEventListener('submit', (e) => {
    e.preventDefault();
    const nameInput = document.getElementById('nameInput');
    const name = nameInput.value.trim();

    if (name) {
        // Trigger fade out CSS transition
        card.classList.add('fade-out');

        // Adjust the DOM after checking the fade-out completed smoothly
        setTimeout(() => {
            // Re-configure user interface setup
            form.style.display = 'none';
            mainTitle.innerHTML = `Welcome, <span class="highlight">${name}</span>!`;
            subText.innerHTML = "We're thrilled to have you here.<br/>Tap or drag anywhere to discover the magic.";

            // Undo fade out flag
            card.classList.remove('fade-out');

            // Produce an explosion burst from exactly the center element visually
            const rect = card.getBoundingClientRect();
            createParticles(rect.left + rect.width / 2, rect.top + rect.height / 2, 120);

            // Defocus input
            document.activeElement.blur();
        }, 500);
    }
});
