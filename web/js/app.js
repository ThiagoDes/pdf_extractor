async function uploadFile() {
  const input = document.getElementById('fileInput');
  const loader = document.getElementById('loader');
  const resultado = document.getElementById('resultado');
  const saveButtons = document.getElementById('saveButtons');
  const enviarBtn = document.getElementById('enviarBtn'); // adicione id="enviarBtn" no botão enviar

  if (!input.files.length) {
    alert('Selecione um arquivo PDF');
    return;
  }

  const file = input.files[0];
  const formData = new FormData();
  formData.append('file', file);

  // Desabilita input e botão
  input.disabled = true;
  enviarBtn.disabled = true;

  loader.style.display = "block"; 
  resultado.textContent = "";
  saveButtons.classList.add("hidden");

  try {
    const response = await fetch('http://localhost:8000/extract-text/', {
      method: 'POST',
      body: formData
    });

    const data = await response.json();

    if (data.error) {
      resultado.textContent = 'Erro: ' + data.error;
    } else {
      resultado.textContent = data.text || 'Nenhum texto encontrado';
      saveButtons.classList.remove("hidden");
    }
  } catch (err) {
    resultado.textContent = 'Erro ao enviar o arquivo';
  } finally {
    loader.style.display = "none";
    // Reabilita input e botão
    input.disabled = false;
    enviarBtn.disabled = false;
  }
}

function saveAsTXT() {
  const text = document.getElementById('resultado').textContent;
  const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "extracao.txt";
  link.click();
}

function saveAsWord() {
  const text = document.getElementById('resultado').textContent;
  const blob = new Blob([text], { type: "application/msword" });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "extracao.doc";
  link.click();
}
