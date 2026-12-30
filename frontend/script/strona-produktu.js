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

function przesun(przycisk, kierunek) {

    const artykul = przycisk.closest("article");
    const produkty = artykul.querySelectorAll(".inneProdukty");

    let i = Number(artykul.dataset.indeks);

    if(kierunek && i > 0) i--;

    else if(!kierunek && i < produkty.length - 1) i++;

    else return;

    artykul.dataset.indeks = i;

    produkty.forEach((produkty, j) => produkty.style.transform = `translateX(${(j - i) * 100}%)`);

};



