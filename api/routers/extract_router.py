from fastapi import APIRouter, UploadFile, File
from fastapi.responses import JSONResponse
from api.services.pdf_service import save_and_extract
from api.schemas import ExtractResponse, ErrorResponse

router = APIRouter()

@router.post("/extract-text/", response_model=ExtractResponse, responses={400: {"model": ErrorResponse}})
async def extract_text(file: UploadFile = File(...)):
    try:
        texto = save_and_extract(file)
        return ExtractResponse(filename=file.filename, text=texto)
    except ValueError as ve:
        return JSONResponse(status_code=400, content={"error": str(ve)})
    except Exception as e:
        return JSONResponse(status_code=400, content={"error": str(e)})
