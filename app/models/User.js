
const { DataTypes } = require('sequelize');
const sequelize = require('../../config/db'); // ✅
const moment = require("moment");

const User = sequelize.define('User', {
  id: {
    type: DataTypes.BIGINT.UNSIGNED,
    primaryKey: true,
    autoIncrement: true,
  },

  name: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },

  email: {
    type: DataTypes.STRING(255),
    allowNull: false,
  },

  phone_no: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },

  password: {
    type: DataTypes.STRING(255),
    allowNull: true,
  },

  role: {
    type: DataTypes.ENUM('A', 'S'),
    allowNull: false,
    comment: 'A=>Admin, S=>Student',

  },


  status: {
    type: DataTypes.ENUM('A', 'P', 'S', 'D'),
    allowNull: true,
    defaultValue: 'A',
    comment: 'A=>Active, P=>Pending, S=>Suspend, D=>Deleted',
  },
  profile_photo: {
    type: DataTypes.STRING(55),
    allowNull: true,
    defaultValue: null
  },
  created_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

  updated_at: {
    type: DataTypes.DATE,
    allowNull: false,
    defaultValue: moment().utc().format('YYYY-MM-DD HH:mm:ss')
  },

}, {
  tableName: 'users',
  timestamps: false, // We'll handle created_at/updated_at manually
}

);
User.beforeUpdate(instance => {
  instance.updated_at = moment().utc().format('YYYY-MM-DD HH:mm:ss');
});

module.exports = User;
