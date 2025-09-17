
document.getElementById('current-year').textContent = new Date().getFullYear();


const texts = ['Web Developer', 'Ethical Hacker', 'Full-Stack Coder']; 
let count = 0;
let index = 0;
let currentText = '';
let letter = '';
(function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    letter = currentText.slice(0, ++index);

    const typingElement = document.getElementById('typing-text');
    if (typingElement) {
        typingElement.textContent = letter;
    }

    if (letter.length === currentText.length) {
        count++;
        index = 0;
        
        setTimeout(type, 1000);
    } else {
        setTimeout(type, 150); 
    }
}());