let listaCarros = [
    {
        "nome": "Drako GTE",
        "img": "img/dralo-gte.webp",
        "descricao": "O Drako GTE é um sedã esportivo elétrico"
    },
    {
        "nome": "De Tomaso P72",
        "img": "img/de-tomaso.webp",
        "descricao": "O nome P72 deriva do protótipo P70"
    },
    {
        "nome": "Ferrari laFerrari",
        "img": "img/ferrari-laferrari.webp",
        "descricao": "laFerrari, nome do projeto F150, é um supercarro híbrido"
    },
    {
        "nome": "Pagani Huayra",
        "img": "img/pagani-huayra.webp",
        "descricao": "O Huayra tem um motor V12 central de alto desempenho"
    },
    {
        "nome": "Mclaren Elva",
        "img": "img/mclaren-elva.webp",
        "descricao": "Puro, ajustado e tecnologicamente avançado"
    },
    {
        "nome": "Czinger 21C",
        "img": "img/czinger-21c.webp",
        "descricao": "A Czinger Vehicles utiliza tecnologia de impressão 3D"
    }
];

listaCarros.map((carro, posicao) => {
    let cardCarro = document.getElementById("cards");
    cardCarro.innerHTML += `
        <div class="col-md-4 mb-4">
            <div class="card m-2">
                <img src="${carro.img}" alt="${carro.nome}" class="card-img-top" style="width: 100%; height: 15rem;">
                <div class="card-body">
                    <h5 class="card-title">${carro.nome}</h5>
                    <p class="card-text">${carro.descricao}</p>
                    <a href="#" class="btn btn-secondary" onclick="zoomImg('${posicao}')">
                        <i class="bi bi-zoom-in"></i> Detalhes
                    </a>
                </div>
            </div>
        </div>
    `;
});


function zoomImg(posicao) {
    let carroSelecionado = listaCarros[posicao];
    document.getElementById("nomeCarro").innerHTML = carroSelecionado.nome;
    document.getElementById("descricaoCarro").innerHTML = carroSelecionado.descricao;
    document.getElementById("imgModal").src = carroSelecionado.img;

    new bootstrap.Modal('#zoomImg').show();
}

function alterarTemaSite() {
    let tema = document.querySelector("html").getAttribute("data-bs-theme");
    if (tema === "dark") {
        document.querySelector('html').setAttribute("data-bs-theme", "light");
        document.querySelector("#alterarTemaSite").innerHTML = `<i class="bi bi-moon-fill"></i>`
    } else {
        document.querySelector('html').setAttribute("data-bs-theme", "dark");
        document.querySelector("#alterarTemaSite").innerHTML = `<i class="bi bi-brightness-high-fill"></i>`
    }
}