(function () {
  var commands = [
    { name: 'Go to top', action: function () { window.scrollTo({ top: 0, behavior: 'smooth' }); } },
    { name: 'Toggle dark mode', action: function () { document.body.classList.toggle('dark'); } },
    { name: 'Reload page', action: function () { window.location.reload(); } }
  ];

  var overlay = document.getElementById('command-menu-overlay');
  var input = document.getElementById('command-menu-input');
  var list = document.getElementById('command-menu-list');
  var trigger = document.getElementById('command-menu-trigger');

  var filtered = commands.slice();
  var activeIndex = 0;

  function render() {
    list.innerHTML = '';

    if (filtered.length === 0) {
      var empty = document.createElement('li');
      empty.className = 'command-menu-empty';
      empty.textContent = 'No matching commands';
      list.appendChild(empty);
      return;
    }

    filtered.forEach(function (command, index) {
      var item = document.createElement('li');
      item.textContent = command.name;
      item.setAttribute('role', 'option');
      item.setAttribute('aria-selected', index === activeIndex ? 'true' : 'false');
      item.addEventListener('click', function () {
        runCommand(command);
      });
      list.appendChild(item);
    });
  }

  function filterCommands(query) {
    var normalized = query.trim().toLowerCase();
    filtered = commands.filter(function (command) {
      return command.name.toLowerCase().indexOf(normalized) !== -1;
    });
    activeIndex = 0;
    render();
  }

  function runCommand(command) {
    closeMenu();
    command.action();
  }

  function openMenu() {
    overlay.hidden = false;
    input.value = '';
    filterCommands('');
    input.focus();
  }

  function closeMenu() {
    overlay.hidden = true;
    trigger.focus();
  }

  function isMenuOpen() {
    return !overlay.hidden;
  }

  function moveActive(delta) {
    if (filtered.length === 0) return;
    activeIndex = (activeIndex + delta + filtered.length) % filtered.length;
    render();
  }

  document.addEventListener('keydown', function (event) {
    var isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k';

    if (isShortcut) {
      event.preventDefault();
      isMenuOpen() ? closeMenu() : openMenu();
      return;
    }

    if (!isMenuOpen()) return;

    if (event.key === 'Escape') {
      event.preventDefault();
      closeMenu();
    } else if (event.key === 'ArrowDown') {
      event.preventDefault();
      moveActive(1);
    } else if (event.key === 'ArrowUp') {
      event.preventDefault();
      moveActive(-1);
    } else if (event.key === 'Enter') {
      event.preventDefault();
      if (filtered[activeIndex]) {
        runCommand(filtered[activeIndex]);
      }
    }
  });

  input.addEventListener('input', function () {
    filterCommands(input.value);
  });

  overlay.addEventListener('click', function (event) {
    if (event.target === overlay) {
      closeMenu();
    }
  });

  trigger.addEventListener('click', openMenu);
})();
