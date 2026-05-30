import { useState } from "react"
import "./Login.css"

interface Props {
  onLogin: (username: string, senha: string) => Promise<void>
}

export default function Login({ onLogin }: Props) {
  const [username, setUsername] = useState("")
  const [senha, setSenha] = useState("")
  const [erro, setErro] = useState("")

  async function handleLogin() {
    try {
      await onLogin(username, senha)
      setErro("")
    } catch {
      setErro("Usuário ou senha inválidos")
    }
  }

  return (
    <div className="login-container">
      <h1 className="login-title">LOGIN</h1>
      <div className="login-box">
        <label>USUÁRIO</label>
        <input value={username} onChange={e => setUsername(e.target.value)} />
        <label>SENHA</label>
        <input type="password" value={senha} onChange={e => setSenha(e.target.value)} />
        {erro && <p className="login-erro">{erro}</p>}
        <button onClick={handleLogin}>ENTRAR</button>
      </div>
    </div>
  )
}