const log = console.log;
const tabs = document.querySelectorAll(".container .item");
const pageBg = document.body;

tabs.forEach((tab, ind) => {
  tab.addEventListener("click", () => {
    tabs.forEach((prev) => {
      prev.classList.remove("active");
    });

    const currentColor =
      getComputedStyle(tab).getPropertyValue("background-color");
    log(currentColor);
    tab.classList.add("active");
    pageBg.style.backgroundColor = currentColor;
  });
});
