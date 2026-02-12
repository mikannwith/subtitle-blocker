// console.log("Subtitle Blocker is running!");

console.log("=======SUBTITLE BLOCKER START=======");

window.addEventListener("load", function () {
  //创建一个新的div元素
  const blocker = document.createElement("div");

  //设置样式
  blocker.style.position = "fixed";
  blocker.style.bottom = "0";
  blocker.style.left = "0";
  blocker.style.width = "100%";
  blocker.style.height = "120px";
  blocker.style.background = "red";
  blocker.style.zIndex = "2147483647";

  //把这个div加载到页面中
  document.body.appendChild(blocker);

  console.log("=======BLOCKER ADDED=======");
});
