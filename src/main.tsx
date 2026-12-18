// Entry: styles load with the page; the app hydrates right after the first paint,
// so the pre-rendered hero shows before any JavaScript work happens.
import '@fontsource/anton/latin-400.css';
import '@fontsource-variable/fraunces/wght.css';
import '@fontsource-variable/dm-sans/wght.css';
import './styles.css';

let started = false;
const start = () => {
  if (started) return;
  started = true;
  import('./boot');
};

if (document.readyState === 'complete') start();
else {
  window.addEventListener('load', start, { once: true });
  window.setTimeout(start, 2500);
}
