const { Sequelize, DataTypes } = require("sequelize")
const dbHandler = new Sequelize("data", "root", "", {
    dialect: "mysql",
    host: "localhost"
})
const userTabel = dbHandler.define('user', {
    id: {
        type: DataTypes.INTEGER,
        autoIncrement: true,
        allowNull: false,
        primaryKey: true
    },
    username: {
        type: DataTypes.STRING,
        allowNull: false
    },
    password: {
        type: DataTypes.STRING,
        allowNull: false
    }
})
const subjectTable = dbHandler.define("subject", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    name: {
        type: DataTypes.STRING,
        allowNull: false
    }
})
const connectionTable = dbHandler.define("connection", {
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        allowNull: false,
        autoIncrement: true
    },
    userID: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subjectID: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})
const gradeTable = dbHandler.define("grade", {
    id: {
        type: DataTypes.INTEGER,
        allowNull: false,
        autoIncrement: true,
        primaryKey: true
    },
    number: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    subjectID: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    userID: {
        type: DataTypes.INTEGER,
        allowNull: false
    }
})

/*Ref: subject.id < grade.subjectID
Ref: user.id < userSubjectConnection.userID
Ref: subject.id < userSubjectConnection.subjectID
Ref: user.id < grade.userID*/

//hasMany
//belongsTo

//subject.id < grade.subjectID
subjectTable.hasMany(gradeTable, { foreignKey: 'subjectID', sourceKey: 'id' })
//tábla megnevezése
//egy vagy több van belőle, a kapcsolatban
//melyik táblával van kapcsolatban
//mi az idegen kulcs a távoli táblában
//mi a helyi kulcs a kezdő táblában
gradeTable.belongsTo(subjectTable, { foreignKey: "subjectID", targetKey: 'id' })

//user.id < userSubjectConnection.userID
userTabel.hasMany(connectionTable, { foreignKey: "userID", sourceKey: "id" })
connectionTable.belongsTo(userTabel, { foreignKey: "userID", targetKey: "id" })

//subject.id < userSubjectConnection.subjectID
subjectTable.hasMany(connectionTable, { foreignKey: "subjectID", sourceKey: "id" })
connectionTable.belongsTo(subjectTable, { foreignKey: "subjectID", targetKey: "id" })

//user.id < grade.userID
userTabel.hasMany(gradeTable, { foreignKey: "userID", sourceKey: "id" })
gradeTable.belongsTo(userTabel, { foreignKey: "userID", targetKey: "id" })

exports.subject = subjectTable
exports.user = userTabel
exports.grade = gradeTable
exports.connection = connectionTable