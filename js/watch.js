const modalLayer = document.getElementById('modalLayer');
const alertImage = document.getElementById('alertImage');
const escapeAudio = document.getElementById('escapeAudio');
const deactivatedAudio = document.getElementById('deactivatedAudio');

const modalAssets = {
  escape: { image: 'assets/smartwatch/escape-modal.png', audio: escapeAudio },
  deactivated: { image: 'assets/smartwatch/deactivated-modal.png', audio: deactivatedAudio }
};

function stopSounds() {
  [escapeAudio, deactivatedAudio].forEach(audio => {
    audio.pause();
    audio.currentTime = 0;
  });
}

function showModal(type) {
  stopSounds();
  const item = modalAssets[type];
  alertImage.src = item.image;
  alertImage.alt = type === 'escape' ? 'Escape detected alert' : 'Bomb deactivated alert';
  // Restart the drop animation each time the alert is shown.
  alertImage.style.animation = 'none';
  void alertImage.offsetWidth;
  alertImage.style.animation = '';
  modalLayer.hidden = false;
  item.audio.currentTime = 0;
  item.audio.play().catch(() => {
    // Browsers can block sound; the visitor can still view and dismiss the alert.
  });
}

function returnHome() {
  modalLayer.hidden = true;
  stopSounds();
}

document.getElementById('escapeTrigger').addEventListener('click', event => {
  event.stopPropagation();
  showModal('escape');
});

document.getElementById('deactivatedTrigger').addEventListener('click', event => {
  event.stopPropagation();
  showModal('deactivated');
});

// Clicking anywhere on either overlay dismisses it.
modalLayer.addEventListener('click', returnHome);
document.getElementById('resetButton').addEventListener('click', returnHome);

document.addEventListener("interface-change", returnHome);

// Start in the home state.
returnHome();
