const express = require('express')
const cors = require('cors')
const swaggerUi = require('swagger-ui-express')
const swaggerSpec = require('./swagger')

const authRouter = require('./routes/auth')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/auth', authRouter)
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerSpec))

app.use((req, res) => {
   res.status(404).json({ message: '해당 경로가 존재하지 않습니다.' })
})

module.exports = app
