const residuos = [
    // 🟢 ORGÂNICOS
    {nome:"🍌 Banana", tipo:"organico"},
    {nome:"🍎 Casca de Maçã", tipo:"organico"},
    {nome:"🥬 Folhas de Verdura", tipo:"organico"},
    {nome:"🌽 Sabugo de Milho", tipo:"organico"},
    {nome:"☕ Borra de Café", tipo:"organico"},

    // 🔵 RECICLÁVEIS
    {nome:"📰 Jornal", tipo:"reciclavel"},
    {nome:"📦 Caixa de Papelão", tipo:"reciclavel"},
    {nome:"🍾 Garrafa de Vidro", tipo:"reciclavel"},
    {nome:"🥫 Lata de Alumínio", tipo:"reciclavel"},
    {nome:"🧴 Garrafa Plástica", tipo:"reciclavel"},

    // ⚫ DOMÉSTICOS
    {nome:"🧻 Papel Higiênico", tipo:"domestico"},
    {nome:"🧼 Esponja Usada", tipo:"domestico"},
    {nome:"🗑️ Resíduo do Lixo Comum", tipo:"domestico"},
    {nome:"🧽 Pano Velho", tipo:"domestico"},

    // ⚪ HOSPITALARES
    {nome:"💉 Seringa", tipo:"hospitalar"},
    {nome:"🩹 Curativo", tipo:"hospitalar"},
    {nome:"🧤 Luvas Cirúrgicas", tipo:"hospitalar"},
    {nome:"🧪 Tubo de Exame", tipo:"hospitalar"},

    // 🟠 INDUSTRIAIS
    {nome:"🛢️ Óleo Industrial", tipo:"industrial"},
    {nome:"🧪 Solvente Químico", tipo:"industrial"},
    {nome:"⚙️ Restos de Produção", tipo:"industrial"},
    {nome:"🏭 Resíduo de Fábrica", tipo:"industrial"},

    // 🟢 ELETRÔNICOS
    {nome:"📱 Celular", tipo:"eletronico"},
    {nome:"💻 Computador", tipo:"eletronico"},
    {nome:"🔋 Pilha", tipo:"eletronico"},
    {nome:"🖨️ Impressora", tipo:"eletronico"},
    {nome:"⌨️ Teclado", tipo:"eletronico"},

    // ☢️ RADIOATIVOS
    {nome:"☢️ Material Nuclear", tipo:"radioativo"},
    {nome:"⚠️ Resíduo Contaminado", tipo:"radioativo"},
    {nome:"🧪 Elemento Radioativo", tipo:"radioativo"}
];

let pontos = 0;
let atual = {};
let jogoAtivo = true;

const divRes = document.getElementById("residuo");
const spanPontos = document.getElementById("pontos");
const telaVitoria = document.getElementById("vitoria");

function novo() {
    atual = residuos[Math.floor(Math.random() * residuos.length)];
    divRes.textContent = atual.nome;
}

function checar(tipo) {
    if (!jogoAtivo) return;

    if (tipo === atual.tipo) {
        pontos += 10;
    } else {
        pontos -= 5;
    }

    if (pontos < 0) pontos = 0;

    spanPontos.textContent = pontos;

    if (pontos >= 100) {
        jogoAtivo = false;
        telaVitoria.classList.remove("hidden");
    } else {
        novo();
    }
}

document.querySelectorAll("button").forEach(btn => {
    btn.addEventListener("click", () => {
        if (btn.dataset.tipo) {
            checar(btn.dataset.tipo);
        }
    });
});

function reiniciar() {
    pontos = 0;
    jogoAtivo = true;
    spanPontos.textContent = 0;
    telaVitoria.classList.add("hidden");
    novo();
}

novo();