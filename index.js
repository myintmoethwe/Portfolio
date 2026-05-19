const openSideMenu = () => {
  document.querySelector(".sidemenu").classList.toggle("active");

  document.querySelector("#main-content").classList.toggle("dimmed");
};
const hamburgerMenu = document.querySelector("#nav-icon1");
hamburgerMenu.addEventListener("click", () => {
  hamburgerMenu.classList.toggle("open");
  openSideMenu();
});
document.addEventListener("click", (e) => {
  const sideMenu = document.querySelector(".sidemenu");
  const hamburger = document.querySelector("#nav-icon1");
  if (!sideMenu.contains(e.target) && !hamburger.contains(e.target)) {
    hamburger.classList.remove("open");
    sideMenu.classList.remove("active");
    document.querySelector("#main-content").classList.remove("dimmed");
  }
});

(function () {
  var words = ["MYINT MOE THWE", "FULLSTACK DEVELOPER"],
    i = 0;
  setInterval(function () {
    $("#words").fadeOut(function () {
      $(this)
        .html(words[(i = (i + 1) % words.length)])
        .fadeIn();
    });
  }, 3000);
})();

function moreBtn() {
  var dots = document.getElementById("dots");
  var moreText = document.getElementById("moreText");
  var btn = document.getElementById("myBtn");

  if (dots.style.display === "none") {
    dots.style.display = "inline";
    moreText.style.display = "none";
    btn.innerHTML = "Read More";
  } else {
    dots.style.display = "none";
    moreText.style.display = "inline";
    btn.innerHTML = "Read Less";
  }
}
