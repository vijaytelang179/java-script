const form = document.querySelector('form');
const heightInput = document.getElementById('height');
const weightInput = document.getElementById('weight');
const resultBox = document.querySelector('.final');

function removeErrorMessages() {
  document.querySelectorAll('.error-message').forEach((element) => element.remove());
}

function showError(message) {
  removeErrorMessages();
  const error = document.createElement('p');
  error.className = 'error-message';
  error.textContent = message;
  form.appendChild(error);
}

function calculateBMI(heightCm, weightKg) {
  const heightInMeters = heightCm / 100;
  const bmi = weightKg / (heightInMeters * heightInMeters);
  return bmi;
}

function getBMICategory(bmi) {
  if (bmi < 18.6) {
    return 'Underweight';
  }

  if (bmi <= 24.9) {
    return 'Normal';
  }

  return 'Overweight';
}

form.addEventListener('submit', function (event) {
  event.preventDefault();
  removeErrorMessages();

  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);

  if (!heightInput.value || !weightInput.value) {
    showError('Please enter both height and weight.');
    return;
  }

  if (Number.isNaN(height) || Number.isNaN(weight) || height <= 0 || weight <= 0) {
    showError('Please enter valid positive numbers for height and weight.');
    return;
  }

  const bmi = calculateBMI(height, weight);
  const bmiCategory = getBMICategory(bmi);

  resultBox.textContent = `${bmi.toFixed(1)} (${bmiCategory})`;
});
