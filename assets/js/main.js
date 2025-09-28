
let counterElement = document.getElementById('app');

let counterDecreaseBtn = document.querySelector('.counter_decrease_btn');
let counterResetBtn = document.querySelector('.counter_reset_btn');
let counterIncreaseBtn = document.querySelector('.counter_increase_btn');
let counterVal = 0;


counterDecreaseBtn.addEventListener('click', function () {
  counterVal--;
  displayValue();
});

counterResetBtn.addEventListener('click', function () {
  counterVal = 0;
  displayValue();
});

counterIncreaseBtn.addEventListener('click', function () {
  counterVal++;
  displayValue();
});

function displayValue() {
  counterElement.innerText = counterVal;
}

displayValue();


