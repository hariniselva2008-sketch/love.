// Page transitions
const page1 = document.getElementById('page1');
const page2 = document.getElementById('page2');
const page3 = document.getElementById('page3');
const next1 = document.getElementById('next1');
const namesDisplay = document.getElementById('namesDisplay');
const heartsContainer = document.getElementById('hearts');

next1.addEventListener('click', () => {
    page1.classList.remove('active');
    page2.classList.add('active');
});

// Twinkle stars
for (let i = 0; i < 50; i++) {
    let star = document.createElement('div');
    star.classList.add('star');
    star.style.top = Math.random() * window.innerHeight + 'px';
    star.style.left = Math.random() * window.innerWidth + 'px';
    document.querySelector('.stars').appendChild(star);
}

// Name input
document.addEventListener('keydown', (e) => {
    if (e.key.toLowerCase() === 'p') {
        let name1 = prompt("Enter Name 1:");
        let name2 = prompt("Enter Name 2:");
        if(name1 && name2){
            namesDisplay.textContent = `${name1} ❤️ LOVE ❤️ ${name2}`;
            setTimeout(() => {
                page2.classList.remove('active');
                page3.classList.add('active');
                createHearts();
            }, 2000);
        }
    }
});

// Hearts animation
function createHearts() {
    for(let i=0; i<20; i++){
        let heart = document.createElement('div');
        heart.classList.add('heart');
        heart.style.left = Math.random() * window.innerWidth + 'px';
        heart.style.fontSize = (20 + Math.random()*20) + 'px';
        heart.textContent = '❤️';
        heartsContainer.appendChild(heart);
    }
}
