// google表單的清除選項

const favoriteColorBlock = document.querySelectorAll('input[name="color"]');
const hintBlock = document.querySelector("#hint-block");

favoriteColorBlock.forEach((color) => {
  color.addEventListener("click", function () {
    hintBlock.style.display = "block";
  });
});

hintBlock.addEventListener("click", function () {
  favoriteColorBlock.forEach((color) => {
    color.checked = false;
  });
  hintBlock.style.display = "none";
});
