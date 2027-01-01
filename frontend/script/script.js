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