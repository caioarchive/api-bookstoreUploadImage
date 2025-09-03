import { Router } from "express";
import { atualizarLivro, cadastrarLivro, deletarLivro, listarLivro, listarTodosLivros, cadastrarCapaLivro } from "../controllers/livroControllers.js";


//middleware

import {imageUpload} from "../middleware/imageUpload.js"
const router = Router()

router.post("/", cadastrarLivro)
router.get("/", listarTodosLivros)
router.get("/:id", listarLivro)
router.put("/:id", atualizarLivro)
router.delete('/:id', deletarLivro)

//rotas das imagens

router.post("/:id/imagem", imageUpload.single('imagem'), cadastrarCapaLivro)


export default router