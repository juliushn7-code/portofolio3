module.exports = (sequelize, Sequelize) => {
  const Project = sequelize.define("project", {
    title: {
      type: Sequelize.STRING,
      allowNull: false
    },
    description: {
      type: Sequelize.TEXT
    },
    image: {
      type: Sequelize.STRING
    },
    github_url: {
      type: Sequelize.STRING
    },
    demo_url: {
      type: Sequelize.STRING
    }
  });
  return Project;
};