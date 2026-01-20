const count = document.getElementById('count');
const decreaseBtn = document.getElementById('decrease');
const increaseBtn = document.getElementById('increase');
const resetBtn = document.getElementById('reset'); 
let counter = 0;

function updateDisplay() {
    count.textContent = counter;
    if (counter > 0) {
        count.style.color = 'green';
    } else if (counter < 0) {
        count.style.color = 'red';
    }
    else {
        count.style.color = 'black';
    }
}
decreaseBtn.addEventListener('click',function(){
    counter--;
    updateDisplay();
});
increaseBtn.addEventListener('click',function(){
    counter++;
    updateDisplay();
});
resetBtn.addEventListener('click',function(){
    counter = 0;
    updateDisplay();
});
updateDisplay();

