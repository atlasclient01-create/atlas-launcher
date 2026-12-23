// On GitHub Pages the address is <username>.github.io/<repository>/, so the GitHub links can fill themselves in.
const user = location.hostname.endsWith('.github.io') ? location.hostname.split('.')[0] : null;
const repo = location.pathname.split('/')[1];
if (user && repo) {
  for (const a of document.querySelectorAll('a[data-github]')) {
    a.href = `https://github.com/${user}/${repo}${a.dataset.github}`;
  }
}
