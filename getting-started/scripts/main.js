const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/gentoo.png") {
        myImage.setAttribute("src", "images/gentoo.jpeg");
    } else {
        myImage.setAttribute("src", "images/gentoo.png");
    }
});
