import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  await prisma.funcionario.createMany({
    data: [
      { nomeCompleto: 'DEAN WINCHESTER', username: 'dean', senha: '123', telefone: '12994568473', tipo: 'ADM', endereco: 'Rua A' },
      { nomeCompleto: 'SAM WINCHESTER',  username: 'sam',  senha: '123', telefone: '12998568473', tipo: 'ENGENHEIRO', endereco: 'Rua B' },
      { nomeCompleto: 'JOHN WINCHESTER', username: 'john', senha: '123', telefone: '12994566666', tipo: 'OPERADOR', endereco: 'Rua C' },
    ]
  })

  await prisma.aeronave.createMany({
    data: [
      { id: 'A001', modelo: 'MODELO 1', tipo: 'MILITAR', capacidade: '1000 KG', alcance: '1500 M' },
      { id: 'A002', modelo: 'MODELO 2', tipo: 'MILITAR', capacidade: '1500 KG', alcance: '200 M' },
      { id: 'A003', modelo: 'MODELO 3', tipo: 'MILITAR', capacidade: '3000 KG', alcance: '100 M' },
    ]
  })

  await prisma.peca.createMany({
    data: [
      { id: 'P001', nome: 'PEÇA 1', fornecedor: 'FORNECEDOR 1', tipo: 'NACIONAL',  status: 'EM_PRODUCAO' },
      { id: 'P002', nome: 'PEÇA 2', fornecedor: 'FORNECEDOR 2', tipo: 'IMPORTADA', status: 'EM_PRODUCAO' },
      { id: 'P003', nome: 'PEÇA 3', fornecedor: 'FORNECEDOR 3', tipo: 'NACIONAL',  status: 'EM_PRODUCAO' },
    ]
  })

  await prisma.etapa.createMany({
    data: [
      { id: 'E001', nome: 'ETAPA 1', prazo: '20 / 11 / 2026', status: 'PENDENTE', idAeronave: 'A001' },
      { id: 'E002', nome: 'ETAPA 2', prazo: '20 / 11 / 2026', status: 'PENDENTE', idAeronave: 'A001' },
      { id: 'E003', nome: 'ETAPA 3', prazo: '20 / 11 / 2026', status: 'PENDENTE', idAeronave: 'A001' },
    ]
  })

  await prisma.teste.createMany({
    data: [
      { id: 'T001', tipo: 'ELETRICO',     resultado: 'APROVADO',  idAeronave: 'A001' },
      { id: 'T002', tipo: 'HIDRAULICO',   resultado: 'APROVADO',  idAeronave: 'A001' },
      { id: 'T003', tipo: 'AERODINAMICO', resultado: 'REPROVADO', idAeronave: 'A002' },
    ]
  })

  console.log('Seed concluído!')
}

main().catch(console.error).finally(() => prisma.$disconnect())