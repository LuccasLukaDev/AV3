import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

// Listar todas
router.get('/', async (req, res) => {
  const aeronaves = await prisma.aeronave.findMany({
    include: { pecas: true, etapas: true, testes: true }
  })
  res.json(aeronaves)
})

// Buscar uma
router.get('/:id', async (req, res) => {
  const aeronave = await prisma.aeronave.findUnique({
    where: { id: req.params.id },
    include: { pecas: true, etapas: { include: { funcionarios: { include: { funcionario: true } } } }, testes: true }
  })
  if (!aeronave) return res.status(404).json({ erro: 'Aeronave não encontrada' })
  res.json(aeronave)
})

// Criar
router.post('/', async (req, res) => {
  const { id, modelo, tipo, capacidade, alcance } = req.body
  const existe = await prisma.aeronave.findUnique({ where: { id } })
  if (existe) return res.status(400).json({ erro: 'ID já existe' })
  const aeronave = await prisma.aeronave.create({ data: { id, modelo, tipo, capacidade, alcance } })
  res.status(201).json(aeronave)
})

// Deletar
router.delete('/:id', async (req, res) => {
  await prisma.aeronave.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
})

export default router