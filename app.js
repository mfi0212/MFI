
const APP_LINKS = {
  MFI: "https://mfi0212.github.io/MFI/",
  VSL: "https://mfi0212.github.io/service.solutions/VSL/"
};

function openService(service) {
  if (APP_LINKS[service]) {
    window.location.href = APP_LINKS[service];
  }
}

let deferredPrompt;

const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", event => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.textContent = "Install App";
  installBtn.style.display = "block";
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) {
    alert(
      "Open Chrome menu (⋮) and select Install app or Create shortcut. On iPhone, use Share → Add to Home Screen."
    );
    return;
  }

  deferredPrompt.prompt();

  const choice = await deferredPrompt.userChoice;

  if (choice.outcome === "accepted") {
    installBtn.textContent = "Installing...";
  }

  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installBtn.textContent = "Installed";
  installBtn.disabled = true;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", async () => {
    try {
      const registration =
        await navigator.serviceWorker.register("./sw.js");

      console.log("PWA registered:", registration.scope);
    } catch (error) {
      console.error("PWA error:", error);
    }
  });
}
