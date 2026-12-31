const copy = document.querySelector('#copy');
const label = copy.querySelector('span');
const url = document.querySelector('link[rel="canonical"]').href;
let reset;

copy.hidden = false;
copy.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(url);
    label.textContent = 'Copied!';
    clearTimeout(reset);
    reset = setTimeout(() => { label.textContent = 'Copy link'; }, 2000);
  } catch {
    // Browsers can deny clipboard access. Leave the address selected for manual copying.
    const field = document.querySelector('.tools input');
    field.value = url;
    field.hidden = false;
    copy.hidden = true;
    field.focus();
    field.select();
    field.addEventListener('blur', () => {
      field.hidden = true;
      copy.hidden = false;
    }, { once: true });
  }
});

const games = document.querySelectorAll('.game');
document.addEventListener('keydown', event => {
  if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || document.activeElement.matches('input')) return;
  if (event.key === 'ArrowLeft') games[0].focus();
  if (event.key === 'ArrowRight') games[1].focus();
});

// Only poll while a standard controller is connected. A first press selects a
// poster, and a fresh press on the selected poster opens its normal link.
window.addEventListener('gamepadconnected', ({ gamepad }) => {
  if (gamepad.mapping !== 'standard') return;
  let lastDirection = 0;
  let held = false;
  function readPad() {
    const pad = navigator.getGamepads()[gamepad.index];
    if (!pad?.connected || pad.mapping !== 'standard') return;
    const [x, y] = pad.axes;
    const left = pad.buttons[14].pressed || pad.buttons[12].pressed || x < -.6 || y < -.6;
    const right = pad.buttons[15].pressed || pad.buttons[13].pressed || x > .6 || y > .6;
    const direction = Number(right) - Number(left);
    const confirm = pad.buttons[0].pressed;
    if (document.hasFocus()) {
      if (direction && direction !== lastDirection) {
        games[direction > 0 ? 1 : 0].focus();
      } else if (confirm && !held) {
        const selected = document.querySelector('.game:focus');
        if (selected) selected.click();
        else games[0].focus();
      }
    }
    lastDirection = direction;
    held = confirm;
    requestAnimationFrame(readPad);
  }
  readPad();
});
