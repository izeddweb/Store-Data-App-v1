const body = document.body;

// show text if hover links
const links = document.querySelectorAll(".link");
links.forEach((link) => {
  const spanText = document.createElement("span");
  spanText.className = "hoveredText";
  const text = document.createTextNode(link.getAttribute("data-text"));
  spanText.appendChild(text);

  link.addEventListener("mouseenter", () => {
    link.appendChild(spanText);
  });
  link.addEventListener("mouseleave", () => {
    link.removeChild(spanText);
  });
});

// show compte-btn
const compteBtn = document.querySelector(".compte-btn");
const dropMenu = document.querySelector(".drop-menu");

compteBtn.addEventListener("click", (e) => {
  dropMenu.classList.toggle("show");
});

// toggle button mode
const btnSwitchMode = document.querySelector(".btn-switch-mode");
const toggleMode = document.querySelector(".toggle-Mode");

btnSwitchMode.addEventListener("click", swichMode);
function swichMode() {
  toggleMode.classList.toggle("row-reverse");
  body.classList.toggle("black-mode");
}

//  show list setting
const settingList = document.querySelector(".setting-list");
const btnSettingList = document.querySelector(".btn-setting");

btnSettingList.addEventListener("click", showList);
function showList(e) {
  settingList.classList.toggle("show");
}

// close drop-menu and setting list when clicking outside
document.addEventListener("click", (e) => {
  const clickedInsideDrop = e.target.closest(".drop-menu");
  const clickedOnCompte = e.target.closest(".compte-btn");

  if (!clickedInsideDrop && !clickedOnCompte) {
    if (dropMenu) dropMenu.classList.remove("show");
    if (settingList) settingList.classList.remove("show");
  }
});
