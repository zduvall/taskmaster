/**
 * Wires up an answer input, submit button, and #try-again error message.
 * @param {string} rightAnswer - The expected answer string.
 * @param {string} redirect - The URL to navigate to when the answer matches.
 */
function setupAnswerCheck(rightAnswer, redirect) {
  const init = () => {
    const input = document.querySelector('#answer-input');
    const button = document.querySelector('#submit');
    const tryAgain = document.querySelector('#try-again');

    if (!input || !button || !tryAgain) {
      return;
    }

    const checkAnswer = () => {
      if (input.value.toLowerCase().includes(rightAnswer.toLowerCase())) {
        window.location.href = redirect;
      } else {
        tryAgain.hidden = false;
      }
    };

    button.addEventListener('click', checkAnswer);
    input.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        checkAnswer();
      }
    });
  };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
}
