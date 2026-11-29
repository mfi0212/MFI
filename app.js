
const APP_LINKS = {
  MFI: "https://mfi0212.github.io/mfi.f/main",
  VSL: "https://mfi0212.github.io/MFI/service.solutions/VSL/mainpage"
};

function openService(service) {
  const url = APP_LINKS[service];

  if (!url) {
    alert("Service link is not available.");
    return;
  }

  window.location.href = url;
}

// PWA installation
let installPrompt = null;

const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  installPrompt = event;

  if (installBtn) {
    installBtn.style.display = "block";
  }
});

if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installPrompt) return;

    installPrompt.prompt();

    await installPrompt.userChoice;

    installPrompt = null;
    installBtn.style.display = "none";
  });
}

// Hide install button when already installed
window.addEventListener("appinstalled", () => {
  if (installBtn) {
    installBtn.style.display = "none";
  }
});

// Register service worker
if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration = await navigator.serviceWorker.register(
        "sw.js",
        { scope: "/MFI/" }
      );

      console.log("BS&MFI app ready:", registration.scope);
    } catch (error) {
      console.error("Service worker registration failed:", error);
    }
  });
}
