const interfaceButtons = document.querySelectorAll("[data-interface]");
const interfaces = document.querySelectorAll(".interface");
const menuToggle = document.getElementById("menuToggle");
const demoMenu = document.getElementById("demoMenu");

function switchInterface(target) {
  const selectedInterface = document.getElementById(target);

  // Ignore targets that haven't been built yet.
  if (!selectedInterface) return;

  interfaces.forEach(screen => {
    screen.hidden = screen.id !== target;
  });

  if (target === "robotInterface") {
      document.querySelectorAll("#robotInterface video").forEach(video => {
         video.play().catch(() => {});
      });
   }

  demoMenu.hidden = true;
  menuToggle.setAttribute("aria-expanded", "false");

  // Close and reset any active smartwatch modal/audio.
  document.dispatchEvent(new Event("interface-change"));
}

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";

  menuToggle.setAttribute("aria-expanded", String(!isOpen));
  demoMenu.hidden = isOpen;
});

interfaceButtons.forEach(button => {
  button.addEventListener("click", () => {
    switchInterface(button.dataset.interface);
  });
});

// Close menu when clicking outside it
document.addEventListener("click", event => {
  const clickedInsideMenu = demoMenu.contains(event.target);
  const clickedToggle = menuToggle.contains(event.target);

  if (!clickedInsideMenu && !clickedToggle && !demoMenu.hidden) {
    demoMenu.hidden = true;
    menuToggle.setAttribute("aria-expanded", "false");
  }
});