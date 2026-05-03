import './styles/main.css';
import { add } from './utils/add';
import { multiply } from './utils/multiply';
import { greet } from './utils/greeting';

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
  throw new Error('App root not found.');
}

const sum = add(2, 3);
const product = multiply(4, 5);
const greeting = greet('public visitor');

root.innerHTML = `
  <main class="shell">
    <section class="card">
      <p class="eyebrow">Public Frontend Shell</p>
      <h1>radar-main</h1>
      <p class="copy">
        This repository only contains a small set of non-sensitive frontend placeholder files.
      </p>
      <dl class="stats">
        <div><dt>add(2, 3)</dt><dd>${sum}</dd></div>
        <div><dt>multiply(4, 5)</dt><dd>${product}</dd></div>
        <div><dt>greet()</dt><dd>${greeting}</dd></div>
      </dl>
    </section>
  </main>
`;
