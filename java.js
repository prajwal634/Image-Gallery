

let black = document.querySelector(".black");
let imagebox = document.querySelector(".imagebox");
let img = document.querySelector(".imagebox img");
let close = document.querySelector(".imagebox span");

let gallery = document.querySelector("#gallery");

gallery.addEventListener("click", (event) => {
    let currentimgpath = event.target.src;
black.classList.add("overlayshow");
imagebox.classList.add("imgboxshow");
img.src = currentimgpath;

console.log(currentimgpath);

close.addEventListener("click", () => {
  black.classList.remove("overlayshow");
  imagebox.classList.remove("imgboxshow");

})

black.addEventListener("click", () => {
    black.classList.remove("overlayshow");
  imagebox.classList.remove("imgboxshow");
})

})