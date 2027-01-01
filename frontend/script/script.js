const zmianaIlosci = document.querySelectorAll(".zmianaIlosci");
const ile = document.getElementById("ile");


zmianaIlosci.forEach((przyciski) => {
    przyciski.addEventListener("click", () => {

        if(przyciski.textContent.trim() === "-" && ile.value > 1)
            ile.value = Number(ile.value) - 1;

        else if(przyciski.textContent.trim() === "+")
            ile.value = Number(ile.value) + 1;

    });
});


function pustyInput(){
    if(ile.value === "" || ile.value === "0")
        ile.value = 1;
    if(ile.value > 99)
        ile.value = 99;
}








const mainmenu = document.querySelector("#mainmenu");
const li = document.querySelectorAll("#mainmenu ul li");

function dropPaska(){
    mainmenu.classList.toggle("collapse");
    mainmenu.classList.toggle("dropPaska");
    li[0].classList.toggle("me-5");
    li[1].classList.toggle("me-5");
}

const koszyk = document.querySelector("#koszyk");

function dropKoszyka(){
    koszyk.classList.toggle("PojawienieSieKoszyka");
}