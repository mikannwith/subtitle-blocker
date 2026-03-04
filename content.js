// console.log("Subtitle Blocker is running!");

console.log("=======SUBTITLE BLOCKER START=======");

window.addEventListener("load", function () {
  //创建一个新的div元素
  const blocker = document.createElement("div");

  //设置样式
  blocker.style.position = "fixed";
  blocker.style.top = "500px";
  blocker.style.left = "0";
  blocker.style.width = "100%";
  blocker.style.height = "120px";
  blocker.style.background = "red";
  blocker.style.zIndex = "2147483647";

  //把这个div加载到页面中
  document.body.appendChild(blocker);

  let isDragging = false;
  let offSetX, offSetY;

  blocker.addEventListener("mousedown", function (e) {
    isDragging = true;
    //计算点击位置到box左边缘的距离
    offSetX = e.clientX - blocker.offsetLeft;
    offSetY = e.clientY - blocker.offsetTop;

    console.log(e.clientX, e.clientY);
    console.log(offSetX, offSetY);
  });

  document.addEventListener("mousemove", function (e) {
    if (isDragging) {
      blocker.style.left = e.clientX - offSetX + "px";
      blocker.style.top = e.clientY - offSetY + "px";
    }
  });

  document.addEventListener("mouseup", function () {
    isDragging = false;
    console.log(offSetX, offSetY);
  });

  console.log("=======BLOCKER ADDED=======");
});
