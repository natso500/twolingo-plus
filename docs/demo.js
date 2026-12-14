for (const button of document.querySelectorAll('[data-for]')) {
  const output = document.getElementById(button.dataset.for);
  const caption = button.querySelector('span');
  button.setAttribute('aria-pressed', 'false');
  button.onclick = () => {
    [output.textContent, button.dataset.next] = [button.dataset.next, output.textContent];
    [caption.textContent, button.dataset.label] = [button.dataset.label, caption.textContent];
    button.setAttribute('aria-pressed', String(button.getAttribute('aria-pressed') !== 'true'));
  };
}
const copy = document.getElementById('copy');
copy.onclick = async () => {
  const code = document.querySelector('.digest code');
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = copy.dataset.ok;
  } catch {
    window.getSelection().selectAllChildren(code);
    copy.textContent = copy.dataset.fail;
  }
};
