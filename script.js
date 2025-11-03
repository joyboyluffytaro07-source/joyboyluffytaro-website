// Smooth scrolling and interactivity
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector(this.getAttribute('href')).scrollIntoView({
            behavior: 'smooth'
        });
    });
});

// Simulate parking spot finder
document.getElementById('find-spot-btn').addEventListener('click', () => {
    const spots = ['Spot A1 - Available', 'Spot B2 - Occupied', 'Spot C3 - Available'];
    const randomSpot = spots[Math.floor(Math.random() * spots.length)];
    alert(`Simulated Spot Finder: ${randomSpot}`);
});

// Add loading animation on page load
window.addEventListener('load', () => {
    document.body.style.opacity = '1';
});
document.body.style.opacity = '0';
document.body.style.transition = 'opacity 0.5s';