const toggleButton = document.getElementById("darkModeToggle");
const body = document.body;

// Aktifkan dark mode jika sebelumnya sudah diaktifkan
if (localStorage.getItem("dark-mode") === "enabled") {
  body.classList.add("dark-mode");
}

toggleButton.addEventListener("click", () => {
  body.classList.toggle("dark-mode");

  // Simpan preferensi ke localStorage
  if (body.classList.contains("dark-mode")) {
    localStorage.setItem("dark-mode", "enabled");
  } else {
    localStorage.setItem("dark-mode", "disabled");
  }
});
