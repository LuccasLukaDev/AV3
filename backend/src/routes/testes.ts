import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (req, res) => {
  const testes = await prisma.teste.findMany()
  res.json(testes)
})

router.post('/', async (req, res) => {
  const { id, tipo, resultado, idAeronave } = req.body
  const teste = await prisma.teste.create({ data: { id, tipo, resultado, idAeronave } })
  res.status(201).json(teste)
})

router.put('/:id', async (req, res) => {
  const { tipo, resultado } = req.body
  const teste = await prisma.teste.update({
    where: { id: req.params.id },
    data: { tipo, resultado }
  })
  res.json(teste)
})

router.delete('/:id', async (req, res) => {
  await prisma.teste.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
})

export default router