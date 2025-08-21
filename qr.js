// ===== Captura de elementos da página =====
let codigoqr = document.getElementById('qr-code'); // Imagem onde o QR Code vai aparecer
let texto = document.querySelector('textarea'); // Campo de texto onde o usuário digita ou cola algo
let botaoDownload = document.getElementById('download-btn'); // Botão de download (fica oculto até gerar o QR Code)


// ===== Função que gera o QR Code =====
function generate() {
    // Se o campo estiver vazio, mostra alerta e cancela
    if(texto.value.trim() === "") {
        alert("Digite algum texto para gerar o QR code!");
        return;
    }

    // Define o tamanho do QR Code
    let tamanho = "300x300";

    // Prepara o texto (codifica para URL)
    let textoqr = encodeURIComponent(texto.value);

    // URL base da API de geração de QR Code
    let baseURL = "https://api.qrserver.com/v1/create-qr-code/";

    // Monta a URL final com o texto, tamanho, cor e fundo
    let url = `${baseURL}?data=${textoqr}&size=${tamanho}&color=000000&bgcolor=FFFFFF`;

    // Define essa URL como fonte da imagem do QR Code
    codigoqr.src = url;

    // Mostra o QR Code e o botão de download na tela
    codigoqr.style.display = "block";
    botaoDownload.style.display = "block";
}


// ===== Função para baixar o QR Code como imagem PNG =====
function downloadQR() {
    // Se ainda não gerou o QR Code, alerta e cancela
    if(!codigoqr.src) {
        alert("Gere o QR code primeiro!");
        return;
    }

    // Pede ao usuário o nome do arquivo
    let nomeArquivo = prompt("Digite o nome do arquivo:", "qrcode");
    if(!nomeArquivo) {
        alert("Nome do arquivo não foi fornecido. Download cancelado.");
        return;
    }

    // Cria um canvas temporário para "desenhar" a imagem e salvar como PNG
    const canvas = document.createElement('canvas');
    canvas.width = codigoqr.width;
    canvas.height = codigoqr.height;
    const ctx = canvas.getContext('2d');

    // Cria um novo objeto de imagem com a mesma origem do QR Code
    const img = new Image();
    img.crossOrigin = "anonymous"; // Evita erro de CORS (necessário para baixar imagem de outro servidor)
    img.src = codigoqr.src;

    // Quando a imagem carregar, desenha no canvas e inicia o download
    img.onload = function() {
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // Cria um link para download e aciona automaticamente
        const link = document.createElement('a');
        link.href = canvas.toDataURL('image/png');
        link.download = nomeArquivo + '.png';
        link.click();
    };

    // Se der erro ao carregar a imagem
    img.onerror = function() {
        alert("Não foi possível gerar o download. Tente novamente.");
    };
}


// ===== Animação dos botões (efeito visual) =====
var animateButton = function(e) {
    e.preventDefault(); // Evita comportamento padrão do botão

    // Remove e adiciona a classe de animação para reiniciar o efeito
    e.target.classList.remove('animate');
    e.target.classList.add('animate');

    // Remove a classe após 700ms para poder repetir o efeito depois
    setTimeout(function() {
        e.target.classList.remove('animate');
    }, 700);
};

// Aplica o efeito de animação a todos os botões com a classe "bubbly-button"
var bubblyButtons = document.getElementsByClassName("bubbly-button");
for (var i = 0; i < bubblyButtons.length; i++) {
    bubblyButtons[i].addEventListener('click', animateButton, false);
}
