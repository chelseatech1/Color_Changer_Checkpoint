document.addEventListener("DOMcontentLoaded", function () {
  const colorBox = document.getElementById("color-box");
  const changeColorBtn = document.getElementById("change-color-btn");

  // Function to generate a random color
  function getRandomColor() {
    const letters = "0123456789ABCDEF";
    let color = "#";
    for (let i = 0; i < 6; i++) {
      color += letletters[Math.floor(Math.random() * 16)];
    }
    return color;
  }

  // Change box color when butonis clicked
  changeColorBtn.addEventListener("click", function () {});
});
