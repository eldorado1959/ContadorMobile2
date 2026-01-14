const video = document.getElementById("video");
const canvas = document.getElementById("canvas");
const btn = document.getElementById("capture");
const resultado = document.getElementById("resultado");

const ctx = canvas.getContext("2d");

// ATIVA CÂMERA TRASEIRA NO CELULAR
navigator.mediaDevices.getUserMedia({
  video: { facingMode: { ideal: "environment" } }
})
.then(stream => {
  video.srcObject = stream;
})
.catch(err => {
  alert("❌ Não foi possível acessar a câmera");
  console.error(err);
});

// CAPTURA DA FOTO
btn.addEventListener("click", () => {
  if (!video.videoWidth) {
    resultado.innerText = "⚠️ Câmera ainda não pronta";
    return;
  }

  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;

  ctx.drawImage(video, 0, 0, canvas.width, canvas.height);

  const qtd = contarObjetos();
  resultado.innerText = `🔩 Parafusos detectados: ${qtd}`;
});

// CONTAGEM SIMPLES POR CONTRASTE
function contarObjetos() {
  const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
  const data = imageData.data;

  let pontosEscuros = 0;

  for (let i = 0; i < data.length; i += 4) {
    const brilho = (data[i] + data[i + 1] + data[i + 2]) / 3;
    if (brilho < 80) pontosEscuros++;
  }

  return Math.max(1, Math.floor(pontosEscuros / 1500));
}
