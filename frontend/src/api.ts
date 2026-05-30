const BASE = 'http://localhost:3001'

async function req(path: string, options?: RequestInit) {
  const res = await fetch(`${BASE}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.erro || 'Erro na requisição')
  }
  return res.json()
}

// ── AERONAVES
export const getAeronaves   = ()          => req('/aeronaves')
export const createAeronave = (data: any) => req('/aeronaves', { method: 'POST', body: JSON.stringify(data) })
export const deleteAeronave = (id: string) => req(`/aeronaves/${id}`, { method: 'DELETE' })

// ── ETAPAS
export const getEtapas         = ()                              => req('/etapas')
export const createEtapa        = (data: any)                    => req('/etapas', { method: 'POST', body: JSON.stringify(data) })
export const updateEtapaStatus  = (id: string, status: string)  => req(`/etapas/${id}/status`, { method: 'PATCH', body: JSON.stringify({ status }) })
export const deleteEtapa        = (id: string)                   => req(`/etapas/${id}`, { method: 'DELETE' })
export const addFuncEtapa       = (id: string, funcId: number)  => req(`/etapas/${id}/funcionarios`, { method: 'POST', body: JSON.stringify({ funcionarioId: funcId }) })
export const removeFuncEtapa    = (id: string, funcId: number)  => req(`/etapas/${id}/funcionarios/${funcId}`, { method: 'DELETE' })

// ── PEÇAS
export const getPecas    = ()           => req('/pecas')
export const createPeca  = (data: any) => req('/pecas', { method: 'POST', body: JSON.stringify(data) })
export const updatePeca  = (id: string, data: any) => req(`/pecas/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deletePeca  = (id: string) => req(`/pecas/${id}`, { method: 'DELETE' })

// ── FUNCIONÁRIOS
export const getFuncionarios   = ()           => req('/funcionarios')
export const login             = (username: string, senha: string) => req('/funcionarios/login', { method: 'POST', body: JSON.stringify({ username, senha }) })
export const createFuncionario = (data: any) => req('/funcionarios', { method: 'POST', body: JSON.stringify(data) })
export const updateFuncionario = (id: number, data: any) => req(`/funcionarios/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteFuncionario = (id: number) => req(`/funcionarios/${id}`, { method: 'DELETE' })

// ── TESTES
export const getTestes    = ()           => req('/testes')
export const createTeste  = (data: any) => req('/testes', { method: 'POST', body: JSON.stringify(data) })
export const updateTeste  = (id: string, data: any) => req(`/testes/${id}`, { method: 'PUT', body: JSON.stringify(data) })
export const deleteTeste  = (id: string) => req(`/testes/${id}`, { method: 'DELETE' })