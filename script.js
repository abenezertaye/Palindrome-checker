const textInput = document.getElementById('text-input');
const checkButton = document.getElementById('check-btn');
const resultDisplay = document.getElementById('result');

const validateAndCleanInput = (inputElement) => {
  const inputValue = inputElement.value;
  if (inputValue === "") {
    alert('Please input a value');
    return;
  } else {
    const nonAlphaNumericRegex = /[\W_]/gi;
    const cleanedInput = inputValue.replace(nonAlphaNumericRegex, '');
    return cleanedInput;
  }
};

const palindromeChecker = () => {
  const cleanedValue = validateAndCleanInput(textInput);
  const reversedCharArray = [];
  const charArray = Array.from(cleanedValue);

  for (let i = charArray.length - 1; i >= 0; i--) {
    reversedCharArray.push(charArray[i]);
  }

  const reversedString = reversedCharArray.join('');
  const originalString = charArray.join('');

  if (reversedString.toLowerCase() === originalString.toLowerCase()) {
    resultDisplay.innerHTML = `${textInput.value} is a palindrome`;
  } else {
    resultDisplay.innerHTML = `${textInput.value} is not a palindrome`;
  }
};

checkButton.addEventListener('click', palindromeChecker);
