const { DataTypes } = require('sequelize')

module.exports = (sequelize) => {
   const User = sequelize.define('User', {
      email: {
         type: DataTypes.STRING,
         allowNull: false,
         unique: true,
      },
      password: {
         type: DataTypes.STRING,
         allowNull: false,
      },
      nickname: {
         type: DataTypes.STRING,
         allowNull: false,
      },
      role: {
         type: DataTypes.STRING,
         allowNull: false,
         defaultValue: 'buyer', // 기본값: 구매자
      },
   })
   return User
}
