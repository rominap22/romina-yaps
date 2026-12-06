// Overrides themes/hextra/assets/js/head/theme.js to force light mode only.
// Clears any dark/system choice saved by the old theme toggle so returning
// visitors also get light mode.
function setTheme() {
  document.documentElement.classList.remove("dark");
  document.documentElement.classList.add("light");
  document.documentElement.style.colorScheme = "light";
}
localStorage.removeItem("color-theme");
setTheme();
