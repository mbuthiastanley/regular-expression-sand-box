const regexPattern = document.getElementById('pattern');
const stringToTest = document.getElementById('test-string');
const testButton = document.getElementById('test-btn');
const testResult = document.getElementById('result');

const caseInsensitiveFlag = document.getElementById('i');
const globalFlag = document.getElementById('g');
function getFlags() {
  let flags = '';
  if (caseInsensitiveFlag.checked) {
    flags += 'i';
  }
  if (globalFlag.checked) {
    flags += 'g';
  }
  return flags;
}

testButton.addEventListener('click', function() {
  const patternValue = regexPattern.value;
  const originalText = stringToTest.textContent;
  const flags = getFlags();

  let regex;
  try {
    regex = new RegExp(patternValue, flags);
  } catch (error) {
    testResult.textContent = 'no match';
    return;
  }

  const matches = originalText.match(regex);

  if (!matches) {
    testResult.textContent = 'no match';
    return;
  }

  stringToTest.innerHTML = originalText.replace(regex, function(match) {
    return `<span class="highlight">${match}</span>`;
  });

  testResult.textContent = matches.join(', ');
});