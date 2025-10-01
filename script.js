// Get elements
const yesButton = document.getElementById('yesButton');
const mainContentContainer = document.querySelector('.main-content-container');
const backgroundElementsContainer = document.querySelector('.background-elements');
const fallingCelebrationContainer = document.querySelector('.falling-celebration-container');

// --- 1. Paragraph-by-Paragraph Animation (using data-delay) ---
document.querySelectorAll('.animated-item').forEach(item => {
    const delay = item.getAttribute('data-delay');
    if (delay) {
        item.style.animationDelay = delay;
    }
});

// --- 2. Continuous Background Heart Overlay ---
function createBackgroundElement() {
    const element = document.createElement('div');
    element.classList.add('background-element');
    
    // 50% chance for a heart, 50% for a plain circle
    if (Math.random() > 0.5) {
        const heartShape = document.createElement('div');
        heartShape.classList.add('heart-shape');
        element.appendChild(heartShape);
    } else {
        element.style.width = '12px';
        element.style.height = '12px';
        element.style.backgroundColor = '#ffc0cb';
        element.style.borderRadius = '50%';
    }

    // Set random animation properties
    const startX = Math.random() * 100;
    const endX = startX + (Math.random() - 0.5) * 60;
    element.style.setProperty('--start-x', `${startX}vw`);
    element.style.setProperty('--end-x', `${endX}vw`);
    element.style.animationDelay = `${Math.random() * 20}s`;
    element.style.animationDuration = `${20 + Math.random() * 10}s`;
    
    backgroundElementsContainer.appendChild(element);

    element.addEventListener('animationend', () => { element.remove(); });
}

// Generate a continuous stream of background elements
let backgroundInterval = setInterval(createBackgroundElement, 500);

// --- 3. Grand Finale on "YES" Click (Falling Hearts/Balloons) ---
function createFallingCelebrationElement() {
    const element = document.createElement('div');
    element.classList.add('falling-element');
    
    // Randomly choose between Heart or Balloon (colored circle)
    const type = Math.floor(Math.random() * 5); // 0=Heart, 1=Red Circle, 2=Blue Circle, 3=Yellow Circle, 4=Heart
    
    if (type === 0 || type === 4) { // Heart
        const heartShape = document.createElement('div');
        heartShape.classList.add('heart-shape');
        element.appendChild(heartShape);
    } else { // Colored Circle (Balloon Effect)
        element.classList.add('circle');
        if (type === 1) element.classList.add('red');
        else if (type === 2) element.classList.add('blue');
        else if (type === 3) element.classList.add('yellow');
    }

    // Randomize starting position and animation properties
    const startX = Math.random() * 100;
    const endX = startX + (Math.random() - 0.5) * 60;
    element.style.left = `${startX}vw`;
    element.style.setProperty('--start-x', `${startX}vw`);
    element.style.setProperty('--end-x', `${endX}vw`);
    element.style.animationDelay = `${Math.random() * 1}s`; 
    
    fallingCelebrationContainer.appendChild(element);

    element.addEventListener('animationend', () => { element.remove(); });
}

// Function to handle the successful acceptance
function handleAcceptance() {
    // 1. Change the button text and apply celebratory styles
    yesButton.innerHTML = '💖 YAYY ARUU! ❤️'; 
    yesButton.classList.add('clicked-success');
    yesButton.removeEventListener('click', handleAcceptance);

    // 2. Trigger the falling hearts and circles
    clearInterval(backgroundInterval); 
    fallingCelebrationContainer.style.zIndex = '10'; 

    for (let i = 0; i < 75; i++) { // Generate 75 falling elements for a big shower
        createFallingCelebrationElement();
    }
}

// --- 4. Delayed Button Activation ---
yesButton.disabled = true;

const buttonActivationDelay = 20000; // Increased delay to 20 seconds (19.5s HTML delay + 0.5s buffer)
setTimeout(() => {
    yesButton.disabled = false;
    yesButton.style.cursor = 'pointer'; 
    yesButton.addEventListener('click', handleAcceptance);

    // Initial glow to indicate it's active
    yesButton.style.boxShadow = '0 0 20px rgba(255, 128, 171, 0.8)'; 
}, buttonActivationDelay);