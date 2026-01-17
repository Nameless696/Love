// Check if device is mobile
function isMobileDevice() {
    return /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent) || window.innerWidth <= 768;
}

// Track clicks for mobile
let yesClickCount = 0;
let noClickCount = 0;

const noButtonTexts = [
    "No",
    "Are you sure?",
    "Really sure?",
    "Are you positive?",
    "Suru please....",
    "Just think about it!!",
    "if you say no, i will be really sad...",
    "i will be very sad...",
    "i will be very very very sad...."
];

function handleYesClick() {
    window.location.href = 'yes_page.html';
}

function handleNoClick() {
    if (isMobileDevice()) {
        noClickCount++;
        const noButton = document.querySelector('.no-button');
        const yesButton = document.querySelector('.yes-button');
        
        // Cycle through the messages
        const textIndex = Math.min(noClickCount, noButtonTexts.length - 1);
        noButton.textContent = noButtonTexts[textIndex];
        
        // Make No button smaller
        const newNoSize = Math.max(0.6, 1.5 - (noClickCount * 0.1));
        noButton.style.fontSize = newNoSize + 'em';
        noButton.style.padding = Math.max(5, 10 - noClickCount * 0.5) + 'px ' + Math.max(10, 20 - noClickCount * 1) + 'px';
        
        // Make Yes button BIGGER each time No is clicked
        const newYesSize = 1.5 + (noClickCount * 0.5); // Start at 1.5em, grow by 0.5em each click
        yesButton.style.fontSize = newYesSize + 'em';
        yesButton.style.padding = (10 + noClickCount * 5) + 'px ' + (20 + noClickCount * 10) + 'px';
        
    } else {
        // Desktop: make the No button move away
        const noButton = document.querySelector('.no-button');
        
        // Get random position
        const randomX = Math.floor(Math.random() * (window.innerWidth - 100));
        const randomY = Math.floor(Math.random() * (window.innerHeight - 50));
        
        // Move the button to random position
        noButton.style.position = 'absolute';
        noButton.style.left = randomX + 'px';
        noButton.style.top = randomY + 'px';
    }
}

// Setup on page load
document.addEventListener('DOMContentLoaded', function() {
    const noButton = document.querySelector('.no-button');
    const yesButton = document.querySelector('.yes-button');
    
    if (isMobileDevice()) {
        // Set initial text to "No" for mobile
        noButton.textContent = 'No';
        noButton.classList.add('mobile');
        
        // Make sure buttons are in normal flow
        const buttonsContainer = document.querySelector('.buttons');
        buttonsContainer.style.display = 'flex';
        buttonsContainer.style.flexDirection = 'column';
        buttonsContainer.style.alignItems = 'center';
        buttonsContainer.style.gap = '15px';
        
    } else {
        // Desktop: make the No button move away on hover
        noButton.addEventListener('mouseenter', function() {
            const randomX = Math.floor(Math.random() * (window.innerWidth - 100));
            const randomY = Math.floor(Math.random() * (window.innerHeight - 50));
            
            noButton.style.position = 'absolute';
            noButton.style.left = randomX + 'px';
            noButton.style.top = randomY + 'px';
        });
    }
});
