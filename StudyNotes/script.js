// Study Notes — shared script
// Pages are plain static HTML linked to each other, so this file only
// adds small optional touches. Safe to leave as-is.

document.addEventListener('DOMContentLoaded', () => {
  // Highlight the current date-chip on subject pages / note pages,
  // based on the current file name, so it's obvious which entry is open.
  const current = window.location.pathname.split('/').pop();
  document.querySelectorAll('.entries-list a').forEach(link => {
    const href = link.getAttribute('href') || '';
    if (href.endsWith(current)) {
      link.classList.add('current');
    }
  });
});
