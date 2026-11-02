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




