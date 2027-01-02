const zmianaIlosci = document.querySelectorAll(".zmianaIlosci");
const ile = document.querySelectorAll(".ile");


for(let i = 0; i < zmianaIlosci.length; i++){
    zmianaIlosci[i].addEventListener("click", () => {

        if(zmianaIlosci[i].textContent.trim() === "-" && ile[i / 2].value > 1)
            ile[i / 2].value = Number(ile[i / 2].value) - 1;

        else if(zmianaIlosci[i].textContent.trim() === "+")
            ile[(i - 1) / 2].value = Number(ile[(i - 1) / 2].value) + 1;

    });
}


function pustyInput(ktory){
    if(ktory.value === "" || ktory.value === "0")
        ktory.value = 1;
    if(ktory.value > 99)
        ktory.value = 99;
}








const mainmenu = document.querySelector("#mainmenu");
const koszyk = document.querySelector("#koszyk");

if(koszyk != null) console.log(koszyk);

const li = document.querySelectorAll("#mainmenu ul li");

let mainmenuOpadniete = false;
let koszykOpadniety = false;

function dropPaska(){
    mainmenuOpadniete ? mainmenuOpadniete = false : mainmenuOpadniete = true;

    console.log("cos");

    if(mainmenuOpadniete && koszykOpadniety){

        document.getElementById("PrzyciskKoszyka").blur();

    }


    mainmenu.classList.toggle("collapse");
    mainmenu.classList.toggle("dropPaska");
    li[0].classList.toggle("me-5");
    li[1].classList.toggle("me-5");
}


function dropKoszyka(){

    koszykOpadniety ? koszykOpadniety = false : koszykOpadniety = true;

    console.log("cos");

    if(mainmenuOpadniete && koszykOpadniety){

        document.getElementById("PrzyciskMenu").blur();
    
    }

    koszyk.classList.toggle("PojawienieSieKoszyka");
}