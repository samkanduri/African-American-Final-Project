const timeline = document.querySelector('.timeline-controls');
const stories = [...document.querySelectorAll('.story')];
const tabs = stories.map((story) => {
  const button = document.createElement('button');
  const year = document.createElement('strong');
  const sport = document.createElement('span');

  button.type = 'button';
  button.id = `tab-${story.id}`;
  button.setAttribute('role', 'tab');
  button.setAttribute('aria-controls', story.id);
  year.textContent = story.dataset.year;
  sport.textContent = story.dataset.sport;
  button.append(year, sport);
  timeline.append(button);

  story.setAttribute('role', 'tabpanel');
  story.setAttribute('aria-labelledby', button.id);
  story.tabIndex = 0;
  return button;
});

function selectStory(index, updateAddress = false) {
  for (const [i, tab] of tabs.entries()) {
    const selected = i === index;
    tab.setAttribute('aria-selected', String(selected));
    tab.tabIndex = selected ? 0 : -1;
    stories[i].hidden = !selected;
  }
  if (updateAddress) {
    history.replaceState(null, '', `#${stories[index].id}`);
  }
}

function selectFromAddress() {
  const id = location.hash.slice(1);
  const index = stories.findIndex((story) => story.id === id);
  if (index >= 0) {
    selectStory(index);
    return true;
  }
  return false;
}

timeline.setAttribute('role', 'tablist');
timeline.addEventListener('click', (event) => {
  const index = tabs.indexOf(event.target.closest('button'));
  if (index >= 0) selectStory(index, true);
});
timeline.addEventListener('keydown', (event) => {
  const index = tabs.indexOf(event.target);
  if (index < 0) return;

  let next;
  switch (event.key) {
    case 'ArrowLeft': next = (index + tabs.length - 1) % tabs.length; break;
    case 'ArrowRight': next = (index + 1) % tabs.length; break;
    case 'Home': next = 0; break;
    case 'End': next = tabs.length - 1; break;
    default: return;
  }
  event.preventDefault();
  selectStory(next, true);
  tabs[next].focus();
});

if (!selectFromAddress()) selectStory(0);
timeline.hidden = false;
window.addEventListener('hashchange', selectFromAddress);
