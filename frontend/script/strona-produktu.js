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



