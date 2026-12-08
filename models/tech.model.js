module.exports = (sequelize, Sequelize) => {
  const Tech = sequelize.define("tech", {
    name: {
      type: Sequelize.STRING,
      allowNull: false,
      unique: true
    }
  });
  return Tech;
};