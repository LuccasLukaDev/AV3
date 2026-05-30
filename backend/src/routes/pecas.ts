import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (req, res) => {
  const pecas = await prisma.peca.findMany()
  res.json(pecas)
})

router.post('/', async (req, res) => {
  const { id, nome, fornecedor, tipo, status } = req.body
  const peca = await prisma.peca.create({ data: { id, nome, fornecedor, tipo, status } })
  res.status(201).json(peca)
})

router.put('/:id', async (req, res) => {
  const { nome, fornecedor, tipo, status, idAeronave } = req.body
  const peca = await prisma.peca.update({
    where: { id: req.params.id },
    data: { nome, fornecedor, tipo, status, idAeronave }
  })
  res.json(peca)
})

router.delete('/:id', async (req, res) => {
  await prisma.peca.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
})

export default router