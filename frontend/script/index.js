const banery = document.querySelectorAll(".sekcjanabaner");

const koloryBanerow = [
    "#fff187",
    "rgb(90, 192, 235)",
    "#d92b2b",
    "#7a69ff"
];

let obecnyBaner = 0;

setInterval(() => {

    const staryBaner = banery[obecnyBaner];

    obecnyBaner++;

    if (obecnyBaner >= banery.length) {
        obecnyBaner = 0;
    }

    const nowyBaner = banery[obecnyBaner];

    staryBaner.classList.remove("wejscie");
    staryBaner.classList.add("wyjscie");

    nowyBaner.classList.remove("wyjscie");
    nowyBaner.classList.add("wejscie");

    nowyBaner.style.backgroundColor = koloryBanerow[obecnyBaner];

}, 6000);