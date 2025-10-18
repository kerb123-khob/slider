var next = document.querySelector(".next");
var prev = document.querySelector(".prev");
var sliders = document.querySelectorAll(".slider .item");
var thumbnails = document.querySelectorAll(".thumbnail .small-item");
var countItems = sliders.length;
var itemActive = 0;
next.onclick = function () {
  itemActive += 1;
  if (itemActive >= countItems) {
    itemActive = 0;
  }
  showSlider();
};
prev.onclick = function () {
  itemActive -= 1;
  if (itemActive <= 0) {
    itemActive = countItems - 1;
  }
  showSlider();
};

function showSlider() {
  //old item
  let oldItem = document.querySelector(".slider .item.active");
  if (oldItem) {
    oldItem.classList.remove("active");
  }

  let oldThumbnail = document.querySelector(
    ".slider .thumbnail .small-item.active"
  );
  if (oldThumbnail) {
    oldThumbnail.classList.remove("active");
  }

  // new item
  sliders[itemActive].classList.add("active");
  thumbnails[itemActive].classList.add("active");
}
thumbnails.forEach((el, index) => {
  el.onclick = function () {
    itemActive = index;
    showSlider();
  };
});
// clearInterval(setInterval);
// setInterval = setInterval(() => {
//   next.click();
// }, 5000);
