
const interfaceButtons = document.querySelectorAll("[data-interface]");
const interfaces = document.querySelectorAll(".interface");
const menuToggle = document.getElementById("menuToggle");
const demoMenu = document.getElementById("demoMenu");

function switchInterface(target, updateHistory = true) {
  const selectedInterface = document.getElementById(target);

  // Ignore targets that haven't been built yet.
  if (!selectedInterface || !selectedInterface.classList.contains("interface")) return;

  interfaces.forEach(screen => {
    screen.hidden = screen.id !== target;
  });

  // Play robot instruction videos when entering the robot interface.
  if (target === "robotInterface") {
    document.querySelectorAll("#robotInterface video").forEach(video => {
      video.play().catch(() => {});
    });
  }

  // Update the URL and browser history.
  if (updateHistory && location.hash !== `#${target}`) {
    history.pushState({ interface: target }, "", `#${target}`);
  }

  // Close the menu.
  demoMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");

  // Close and reset any active smartwatch modal/audio.
  document.dispatchEvent(new Event("interface-change"));
}

// Handle menu buttons.
interfaceButtons.forEach(button => {
  button.addEventListener("click", () => {
    switchInterface(button.dataset.interface);
  });
});

// Handle browser Back and Forward navigation.
window.addEventListener("popstate", () => {
  const target = location.hash.slice(1) || "watchApp";
  switchInterface(target, false);
});

// Load the correct interface when the page opens.
function loadInitialInterface() {
  const target = location.hash.slice(1) || "watchApp";

  // Invalid URL hashes fall back to the smartwatch.
  if (!document.getElementById(target)?.classList.contains("interface")) {
    switchInterface("watchApp", true);
  } else {
    switchInterface(target, false);
  }
}

loadInitialInterface();

// Menu toggle.
menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  demoMenu.hidden = isOpen;
});

// Close menu when clicking outside it.
document.addEventListener("click", event => {
  const clickedInsideMenu = demoMenu.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle && !demoMenu.hidden) {
    demoMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});
