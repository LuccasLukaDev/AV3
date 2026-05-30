import { Routes, Route, Navigate } from "react-router-dom"
import { useState, useEffect } from "react"

import Cabess from "../Cabess/Cabess"
import Funcionarios from "../Funcionarios/Funcionarios"
import Etapas from "../Etapas/Etapas"
import Pecas from "../Pecas/Pecas"
import Testes from "../Testes/Testes"
import Aeronaves from "../Aeronaves/Aeronaves"
import Login from "../Login/Login"
import Relatorio from "../Relatorio/Relatorio"

import * as api from '../../api'

type Funcionario = {
  id: number; nomeCompleto: string; username: string; senha: string;
  telefone: string; tipo: string; endereco: string;
}
type Etapa = {
  id: string; nome: string; prazo: string; status: string;
  idAeronave: string; funcionarios: Funcionario[];
}
type Peca = {
  id: string; nome: string; fornecedor: string; tipo: string; status: string; idAeronave?: string;
}
type Teste = {
  id: string; idAeronave: string; tipo: string; resultado: string;
}
type Aeronave = {
  id: string; modelo: string; tipo: string; capacidade: string; alcance: string;
  etapas: Etapa[]; pecas: Peca[]; testes: Teste[];
}

export default function MeuRouter() {
  const [usuarioLogado, setUsuarioLogado] = useState<Funcionario | null>(null)
  const [aeronaves, setAeronaves]         = useState<Aeronave[]>([])
  const [etapas, setEtapas]               = useState<Etapa[]>([])
  const [pecas, setPecas]                 = useState<Peca[]>([])
  const [funcionarios, setFuncionarios]   = useState<Funcionario[]>([])
  const [testes, setTestes]               = useState<Teste[]>([])

  // Carrega tudo do backend ao logar
  useEffect(() => {
    if (!usuarioLogado) return
    api.getAeronaves().then(setAeronaves)
    api.getEtapas().then((data: any[]) => setEtapas(data.map(e => ({
      ...e,
      funcionarios: e.funcionarios?.map((ef: any) => ef.funcionario) ?? []
    }))))
    api.getPecas().then(setPecas)
    api.getFuncionarios().then(setFuncionarios)
    api.getTestes().then(setTestes)
  }, [usuarioLogado])

  // ── IDs
  function proximoId(lista: {id: string}[], prefix: string) {
    if (lista.length === 0) return `${prefix}001`
    const nums = lista.map(x => parseInt(x.id.replace(prefix, '')))
    return `${prefix}${String(Math.max(...nums) + 1).padStart(3, '0')}`
  }

  const idsAeronaves = aeronaves.map(a => a.id)

  function logout() { setUsuarioLogado(null) }

  function temPermissao(pagina: string) {
    if (!usuarioLogado) return false
    if (usuarioLogado.tipo === 'ADM') return true
    if (usuarioLogado.tipo === 'ENGENHEIRO') return ['pecas', 'etapas', 'testes'].includes(pagina)
    if (usuarioLogado.tipo === 'OPERADOR') return ['pecas'].includes(pagina)
    return false
  }

  function SemPermissao() {
    return (
      <main>
        <div style={{ display:'flex', flexDirection:'column', alignItems:'center', justifyContent:'center', flex:1, gap:'16px', fontFamily:"'Rajdhani', sans-serif" }}>
          <span style={{ fontSize:'48px' }}>🚫</span>
          <h2 style={{ color:'rgba(255,100,100,0.9)', fontSize:'28px', fontWeight:700, letterSpacing:'2px', margin:0 }}>ACESSO NEGADO</h2>
          <p style={{ color:'rgba(255,255,255,0.4)', fontSize:'18px', margin:0 }}>Você não tem permissão para acessar esta página.</p>
        </div>
      </main>
    )
  }

  if (!usuarioLogado) {
    return (
      <Login
        onLogin={async (username, senha) => {
          try {
            const user = await api.login(username, senha)
            setUsuarioLogado(user)
          } catch {
            throw new Error('Usuário ou senha inválidos')
          }
        }}
      />
    )
  }

  return (
    <>
      <Cabess />
      <Routes>
        <Route path="/" element={<Navigate to="/pecas" />} />

        <Route path="/relatorio" element={<Relatorio />} />

        <Route path="/aeronaves" element={
          temPermissao('aeronaves') ? (
            <Aeronaves
              aeronaves={aeronaves}
              onLogout={logout}
              proximoId={proximoId(aeronaves, 'A')}
              todasPecas={pecas}
              todasEtapas={etapas}
              todosTestes={testes}
              onSalvar={async (a) => {
                await api.createAeronave(a)
                setAeronaves(await api.getAeronaves())
              }}
              onDeletar={async (id) => {
                await api.deleteAeronave(id)
                setAeronaves(prev => prev.filter(a => a.id !== id))
              }}
              onAtualizarAeronave={async (a) => {
                // atualiza peças vinculadas
                for (const p of a.pecas) {
                  await api.updatePeca(p.id, { ...p, idAeronave: a.id })
                }
                setPecas(await api.getPecas())
                setAeronaves(prev => prev.map(x => x.id === a.id ? a : x))
              }}
            />
          ) : <SemPermissao />
        } />

        <Route path="/etapas" element={
          temPermissao('etapas') ? (
            <Etapas
              etapas={etapas}
              idsAeronaves={idsAeronaves}
              funcionarios={funcionarios}
              onLogout={logout}
              onSalvar={async (e) => {
                const id = proximoId(etapas, 'E')
                await api.createEtapa({ ...e, id })
                const data = await api.getEtapas()
                setEtapas(data.map((x: any) => ({ ...x, funcionarios: x.funcionarios?.map((ef: any) => ef.funcionario) ?? [] })))
              }}
              onDeletar={async (id) => {
                await api.deleteEtapa(id)
                setEtapas(prev => prev.filter(e => e.id !== id))
              }}
              onAtualizarStatus={async (id, status) => {
                await api.updateEtapaStatus(id, status)
                setEtapas(prev => prev.map(e => e.id === id ? { ...e, status } : e))
              }}
              onAtualizarFuncionarios={async (id, funcs) => {
                const etapaAtual = etapas.find(e => e.id === id)
                if (!etapaAtual) return
                const idsAntigos = etapaAtual.funcionarios.map(f => f.id)
                const idsNovos   = funcs.map(f => f.id)
                for (const fid of idsAntigos.filter(x => !idsNovos.includes(x)))
                  await api.removeFuncEtapa(id, fid)
                for (const fid of idsNovos.filter(x => !idsAntigos.includes(x)))
                  await api.addFuncEtapa(id, fid)
                setEtapas(prev => prev.map(e => e.id === id ? { ...e, funcionarios: funcs } : e))
              }}
            />
          ) : <SemPermissao />
        } />

        <Route path="/pecas" element={
          temPermissao('pecas') ? (
            <Pecas
              pecas={pecas}
              onLogout={logout}
              onSalvar={async (p) => {
                const id = proximoId(pecas, 'P')
                await api.createPeca({ ...p, id })
                setPecas(await api.getPecas())
              }}
              onDeletar={async (id) => {
                await api.deletePeca(id)
                setPecas(prev => prev.filter(p => p.id !== id))
              }}
              onEditar={async (p) => {
                await api.updatePeca(p.id, p)
                setPecas(prev => prev.map(x => x.id === p.id ? p : x))
              }}
            />
          ) : <SemPermissao />
        } />

        <Route path="/funcionarios" element={
          temPermissao('funcionarios') ? (
            <Funcionarios
              funcionarios={funcionarios}
              onLogout={logout}
              onSalvar={async (f) => {
                await api.createFuncionario(f)
                setFuncionarios(await api.getFuncionarios())
              }}
              onDeletar={async (id) => {
                await api.deleteFuncionario(id)
                setFuncionarios(prev => prev.filter(f => f.id !== id))
              }}
              onEditar={async (f) => {
                await api.updateFuncionario(f.id, f)
                setFuncionarios(prev => prev.map(x => x.id === f.id ? f : x))
              }}
              usuarioLogadoId={usuarioLogado!.id}
            />
          ) : <SemPermissao />
        } />

        <Route path="/testes" element={
          temPermissao('testes') ? (
            <Testes
              testes={testes}
              idsAeronaves={idsAeronaves}
              onLogout={logout}
              onSalvar={async (t) => {
                const id = proximoId(testes, 'T')
                await api.createTeste({ ...t, id })
                setTestes(await api.getTestes())
              }}
              onDeletar={async (id) => {
                await api.deleteTeste(id)
                setTestes(prev => prev.filter(t => t.id !== id))
              }}
              onEditar={async (t) => {
                await api.updateTeste(t.id, t)
                setTestes(prev => prev.map(x => x.id === t.id ? t : x))
              }}
            />
          ) : <SemPermissao />
        } />
      </Routes> // For Those Who Come After...
    </>
  )
}