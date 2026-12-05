const myImage = document.querySelector("img");

myImage.addEventListener("click", () => {
    const mySrc = myImage.getAttribute("src");
    if (mySrc === "images/gentoo.png") {
        myImage.setAttribute("src", "images/gentoo.jpeg");
    } else {
        myImage.setAttribute("src", "images/gentoo.png");
    }
});

let myButton = document.querySelector("button");
let myHeading = document.querySelector("h1");

function setContinent() {
    const myContinent = prompt("Please enter a continent name.");
    if (!myContinent) {
        setContinent();
    } else {
        localStorage.setItem("continent", myContinent);
        myHeading.textContent = `Penguins of ${myContinent}!`;
    }
}

if (!localStorage.getItem("continent")) {
    setContinent();
} else {
    const storedCont = localStorage.getItem("continent");
    myHeading.textContent = `Penguins of ${storedCont}!`;
}

myButton.addEventListener("click", () => {
    setContinent();
});
