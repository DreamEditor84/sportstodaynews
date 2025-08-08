// Set target dates
const superCupDate = new Date('August 13, 2024 20:00:00').getTime();
const championsLeagueDate = new Date('August 19, 2024 20:00:00').getTime();

// Update countdowns
function updateCountdown() {
    const now = new Date().getTime();
    
    // Super Cup Countdown
    const superCupDistance = superCupDate - now;
    if (superCupDistance > 0) {
        const days = Math.floor(superCupDistance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((superCupDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((superCupDistance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((superCupDistance % (1000 * 60)) / 1000);
        
        document.getElementById('days1').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours1').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes1').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds1').textContent = seconds.toString().padStart(2, '0');
    }
    
    // Champions League Countdown
    const championsLeagueDistance = championsLeagueDate - now;
    if (championsLeagueDistance > 0) {
        const days = Math.floor(championsLeagueDistance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((championsLeagueDistance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((championsLeagueDistance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((championsLeagueDistance % (1000 * 60)) / 1000);
        
        document.getElementById('days2').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours2').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes2').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds2').textContent = seconds.toString().padStart(2, '0');
    }
}

// Update countdown every second
setInterval(updateCountdown, 1000);
updateCountdown();

// Show countdown modal
function showCountdown(eventName) {
    const countdownModal = document.getElementById('countdownModal');
    const modalCountdown = document.getElementById('modalCountdown');
    let timeLeft = 5;

    countdownModal.style.display = 'flex';

    const countdown = setInterval(() => {
        timeLeft--;
        modalCountdown.textContent = timeLeft;

        if (timeLeft <= 0) {
            clearInterval(countdown);
            countdownModal.style.display = 'none';
            // Redirect to Monetag link
            window.open('https://otieu.com/4/9678055', '_blank');
        }
    }, 1000);
}

// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Header scroll effect
window.addEventListener('scroll', function() {
    const header = document.querySelector('header');
    if (window.scrollY > 100) {
        header.style.background = 'rgba(15, 23, 42, 0.98)';
        header.style.boxShadow = '0 2px 20px rgba(0, 0, 0, 0.5)';
    } else {
        header.style.background = 'rgba(15, 23, 42, 0.95)';
        header.style.boxShadow = 'none';
    }
});

// Add exit intent popup
let exitIntentShown = false;
document.addEventListener('mouseleave', function(e) {
    if (e.clientY < 0 && !exitIntentShown) {
        exitIntentShown = true;
        setTimeout(() => {
            if (confirm('Wait! Don\'t miss the live matches. Click OK to watch now!')) {
                showCountdown('Exit Intent');
            }
        }, 500);
    }
});