# PDF Extractor

![Python](https://img.shields.io/badge/python-3.12-blue?logo=python)
![FastAPI](https://img.shields.io/badge/FastAPI-000000?logo=fastapi&logoColor=white)
![License](https://img.shields.io/badge/license-MIT-green)

Sistema simples para extração de texto de arquivos PDF, com frontend web e API em FastAPI.
---

## Funcionalidades

- Upload de arquivos PDF
- Extração de texto de PDFs
- Download do texto extraído em `.txt` ou `.doc`
- Frontend web moderno com indicadores de carregamento (spinner)
- Validação para aceitar apenas arquivos PDF
- Bloqueio do botão de envio durante processamento de arquivos grandes
---

## Como rodar

### Backend (API FastAPI)

1. Entre na pasta do projeto:
   ```bash
   cd api

2. Crie um ambiente virtual (opcional, mas recomendado):

Linux / macOS

python -m venv venv
source venv/bin/activate


Windows

python -m venv venv
venv\Scripts\activate

3. Instale as dependências:

pip install -r requirements.txt

4. Rode a API em modo de desenvolvimento:

uvicorn api.main:app --reload --host 127.0.0.1 --port 8000

5. A API estará disponível em:

http://127.0.0.1:8000

### Frontend (Web)

1. Abra o arquivo index.html no navegador ou use um servidor local (ex.: VS Code Live Server)

2. Escolha um PDF para enviar

3. Aguarde a extração do texto (o botão de envio ficará bloqueado e aparecerá um spinner)

5. Faça download do texto em .txt ou .doc usando os botões de salvar

6. A área de texto é maior para facilitar a visualização do conteúdo extraído

# Estrutura do Projeto
leitor_pdf/
├─ api/
│  ├─ main.py
│  ├─ routers/
│  │  └─ extract_router.py
│  ├─ services/
│  │  └─ pdf_service.py
│  └─ requirements.txt
├─ storage/
│  └─ pdf/  (onde os PDFs enviados são salvos)
├─ frontend/
│  ├─ index.html
│  ├─ css/
│  │  └─ style.css
│  └─ js/
│     └─ app.js
└─ README.md

# Tecnologias

- Python 3.12
- FastAPI
- pdfplumber
- JavaScript
- HTML / CSS
- VS Code (opcional, para debug)

# Observações importantes

- Arquivos que não sejam PDF não serão aceitos pela API.
- PDFs muito grandes podem demorar na extração; um spinner indica que o processo está em andamento.
- O botão de envio fica desativado durante o upload para evitar múltiplos envios simultâneos.
- Os arquivos enviados são salvos temporariamente em storage/pdf/.

# Autor
Thiago Gomes da Silva
