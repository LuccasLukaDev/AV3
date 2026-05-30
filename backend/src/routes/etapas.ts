import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (req, res) => {
  const etapas = await prisma.etapa.findMany({
    include: { funcionarios: { include: { funcionario: true } } }
  })
  res.json(etapas)
})

router.post('/', async (req, res) => {
  const { id, nome, prazo, idAeronave } = req.body
  const etapa = await prisma.etapa.create({
    data: { id, nome, prazo, status: 'PENDENTE', idAeronave }
  })
  res.status(201).json(etapa)
})

router.patch('/:id/status', async (req, res) => {
  const { status } = req.body
  const etapa = await prisma.etapa.update({
    where: { id: req.params.id },
    data: { status }
  })
  res.json(etapa)
})

// Adicionar funcionário à etapa
router.post('/:id/funcionarios', async (req, res) => {
  const { funcionarioId } = req.body
  const rel = await prisma.etapaFuncionario.create({
    data: { etapaId: req.params.id, funcionarioId }
  })
  res.status(201).json(rel)
})

// Remover funcionário da etapa
router.delete('/:id/funcionarios/:funcId', async (req, res) => {
  await prisma.etapaFuncionario.delete({
    where: {
      etapaId_funcionarioId: {
        etapaId: req.params.id,
        funcionarioId: parseInt(req.params.funcId)
      }
    }
  })
  res.json({ ok: true })
})

router.delete('/:id', async (req, res) => {
  await prisma.etapa.delete({ where: { id: req.params.id } })
  res.json({ ok: true })
})

export default router