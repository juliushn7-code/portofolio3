module.exports = (sequelize, Sequelize) => {
  const Message = sequelize.define("message", {
    name: {
      type: Sequelize.STRING,
      allowNull: false
    },
    email: {
      type: Sequelize.STRING,
      allowNull: false
    },
    message: {
      type: Sequelize.TEXT,
      allowNull: false
    }
  });
  return Message;
};