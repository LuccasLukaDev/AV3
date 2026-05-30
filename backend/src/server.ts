import express from 'express'
import cors from 'cors'

import aeronaveRoutes from './routes/aeronaves'
import etapaRoutes from './routes/etapas'
import pecaRoutes from './routes/pecas'
import funcionarioRoutes from './routes/funcionarios'
import testeRoutes from './routes/testes'

const app = express()

app.use(cors())
app.use(express.json())

app.use('/aeronaves', aeronaveRoutes)
app.use('/etapas', etapaRoutes)
app.use('/pecas', pecaRoutes)
app.use('/funcionarios', funcionarioRoutes)
app.use('/testes', testeRoutes)

app.listen(3001, () => console.log('Backend rodando em http://localhost:3001'))