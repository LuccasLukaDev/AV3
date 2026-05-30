import { Router } from 'express'
import { PrismaClient } from '@prisma/client'

const router = Router()
const prisma = new PrismaClient()

router.get('/', async (req, res) => {
  const funcionarios = await prisma.funcionario.findMany()
  res.json(funcionarios)
})

router.post('/login', async (req, res) => {
  const { username, senha } = req.body
  const user = await prisma.funcionario.findFirst({
    where: { username, senha }
  })
  if (!user) return res.status(401).json({ erro: 'Usuário ou senha inválidos' })
  res.json(user)
})

router.post('/', async (req, res) => {
  const { nomeCompleto, username, senha, telefone, tipo, endereco } = req.body
  const existe = await prisma.funcionario.findUnique({ where: { username } })
  if (existe) return res.status(400).json({ erro: 'Username já existe' })
  const func = await prisma.funcionario.create({
    data: { nomeCompleto, username, senha, telefone, tipo, endereco }
  })
  res.status(201).json(func)
})

router.put('/:id', async (req, res) => {
  const { nomeCompleto, username, senha, telefone, tipo, endereco } = req.body
  const existe = await prisma.funcionario.findFirst({
    where: { username, NOT: { id: parseInt(req.params.id) } }
  })
  if (existe) return res.status(400).json({ erro: 'Username já existe' })
  const func = await prisma.funcionario.update({
    where: { id: parseInt(req.params.id) },
    data: { nomeCompleto, username, senha, telefone, tipo, endereco }
  })
  res.json(func)
})

router.delete('/:id', async (req, res) => {
  await prisma.funcionario.delete({ where: { id: parseInt(req.params.id) } })
  res.json({ ok: true })
})

export default router