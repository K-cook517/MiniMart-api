const { Sequelize } = require('sequelize')
const dbConfig = require('../config/config').development

const sequelize = new Sequelize(dbConfig.database, dbConfig.username, dbConfig.password, {
   host: dbConfig.host,
   port: dbConfig.port,
   dialect: dbConfig.dialect,
})

const db = {}
db.sequelize = sequelize
db.Sequelize = Sequelize

// 모델 정의
db.User = require('./user')(sequelize)

module.exports = db
