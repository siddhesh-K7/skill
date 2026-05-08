// Allow text selection by injecting CSS
const style = document.createElement('style');
style.textContent = `
  * {
    user-select: text !important;
    -webkit-user-select: text !important;
    -moz-user-select: text !important;
    -ms-user-select: text !important;
  }
`;
// Wait for head or append to documentElement
if (document.head) {
    document.head.appendChild(style);
} else {
    document.documentElement.appendChild(style);
}

// Intercept events that prevent copying and right-clicking
const eventsToBlock = [
  'contextmenu',
  'copy',
  'paste',
  'cut',
  'selectstart',
  'dragstart'
];

eventsToBlock.forEach(eventName => {
  document.addEventListener(eventName, function(e) {
    e.stopPropagation();
  }, true); // capture phase
});

// Additionally intercept keyboard shortcuts (Ctrl+C, Ctrl+V, Ctrl+A, Ctrl+X)
document.addEventListener('keydown', function(e) {
  if (e.ctrlKey || e.metaKey) {
    const key = e.key.toLowerCase();
    if (['c', 'v', 'x', 'a'].includes(key)) {
      e.stopPropagation();
    }
  }
}, true);
