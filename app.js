// Clock in the status bar
const clock = document.getElementById("clock");
const tick = () => {
  clock.textContent = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};
tick();
setInterval(tick, 15000);

// Boot-up reveal, line by line
const screen = document.querySelector(".screen");
[...screen.children].forEach((el, i) => el.style.setProperty("--i", i));
screen.classList.add("boot");

// Number keys pick a menu item, like an old BBS
const links = [...document.querySelectorAll("#menu a")];
const go = (key) => {
  const link = links.find((a) => a.dataset.key === key);
  if (!link) return false;
  link.classList.add("lit");
  setTimeout(() => { window.location.href = link.href; }, 180);
  return true;
};

document.addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  if (go(e.key)) e.preventDefault();
});

// Tapping the prompt opens the number pad on phones
const cmd = document.getElementById("cmd");
document.querySelector(".prompt").addEventListener("click", () => cmd.focus());
cmd.addEventListener("input", () => {
  go(cmd.value);
  cmd.value = "";
});
