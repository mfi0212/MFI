const APP_LINKS = {
  MFI: "https://mfi0212.github.io/MFI/",
  VSL: "https://mfi0212.github.io/service.solutions/VSL/"
};

function openService(service) {
  if (APP_LINKS[service]) {
    window.location.href = APP_LINKS[service];
  }
}

let deferredPrompt = null;
const installBtn = document.getElementById("installBtn");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  deferredPrompt = event;
  installBtn.style.display = "block";
  installBtn.textContent = "Install App";
  console.log("Install prompt is ready");
});

installBtn.addEventListener("click", async () => {
  if (!deferredPrompt) {
    alert("Install is not available right now.\n\n• Use Chrome\n• Make sure you are on HTTPS\n• Try refreshing the page");
    return;
  }

  deferredPrompt.prompt();
  const { outcome } = await deferredPrompt.userChoice;

  if (outcome === "accepted") {
    installBtn.textContent = "Installing...";
  } else {
    installBtn.textContent = "Install App";
  }

  deferredPrompt = null;
});

window.addEventListener("appinstalled", () => {
  installBtn.textContent = "Installed";
  installBtn.disabled = true;
  deferredPrompt = null;
});

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("./sw.js")
      .then((reg) => {
        console.log("Service Worker registered:", reg.scope);
      })
      .catch((err) => {
        console.error("Service Worker failed:", err);
      });
  });
}