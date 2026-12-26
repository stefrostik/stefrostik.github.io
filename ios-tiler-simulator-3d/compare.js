// The slider over the two pictures of the wall. Without it the page shows both halves.
for (const box of document.querySelectorAll(".compare")) {
  const range = box.querySelector("input");
  const cut = () => box.style.setProperty("--cut", range.value + "%");
  range.addEventListener("input", cut); cut();
}
