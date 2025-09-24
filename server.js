const express = require("express");
const dbHandler = require("./dbHandler");
const JWT = require("jsonwebtoken");

const server = express();
server.use(express.json());
server.use(express.static("public"));

/*dbHandler.connection.sync()
dbHandler.user.sync()
dbHandler.grade.sync()
dbHandler.subject.sync()*/


const szupertitkos = "A kolbász finom."
//const token = "kolbász667"
const titkoskulcs = "sajtoskolbasz"

//middleware
function Auth() {
    return (req, res, next) => {
        const header = req.headers.authorization
        try {
            const decodedToken = JWT.verify(header, titkoskulcs)
            //console.log(decodedToken.username)
            req.username = decodedToken.username
            next()
        }
        catch (err) {
            return res.status(409).json({ "message": 'sikertelen hitelesítés' }).end()
        }
    }
}

server.post("/user", async (req, res) => {
    await dbHandler.user.create({
        username: req.body.username,
        password: req.body.password
    })
    res.status(201).json({ "message":"felhasználó sikeresen létrehozva"}).end()
})
server.get("/user", async (req,res) => {
    res.json(await dbHandler.user.findAll({attributes:['id','username']})).end()
})
server.delete('/user/:id', Auth(), async (req,res) => {
    const id = req.params.id
    const oneUser = await dbHandler.user.findOne({where:{id:id}})
    if(oneUser) {
        await dbHandler.user.destroy({where:{id:id}})
        return res.json({'message':"sikeres törlés"}).end()
    }
    res.json({'message':'Nincs ilyen felhasználó'}).end()
})

server.post("/subject", async (req, res) => {
    await dbHandler.subject.create({
        name: req.body.name
    })
    res.status(201).json({ "message":"tantárgy sikeresen létrehozva"}).end()
})
server.get("/subject", async (req,res) => {
    res.json(await dbHandler.subject.findAll()).end()
})
server.delete('/subject/:id', Auth(), async (req,res) => {
    const id = req.params.id
    const oneSubject = await dbHandler.subject.findOne({where:{id:id}})
    if(oneSubject) {
        await dbHandler.subject.destroy({where:{id:id}})
        return res.json({'message':"sikeres törlés"}).end()
    }
    res.json({'message':'Nincs ilyen tantárgy'}).end()
})

server.post("/grade", async (req, res) => {
    await dbHandler.grade.create({
        number: req.body.number,
        subjectID: req.body.subjectID,
        userID: req.body.userID
    })
    res.status(201).json({ "message":"jegy sikeresen létrehozva"}).end()
})
server.get("/grade", async (req,res) => {
    res.json(await dbHandler.grade.findAll()).end()
})
server.delete('/grade/:id', Auth(), async (req,res) => {
    const id = req.params.id
    const oneSubject = await dbHandler.grade.findOne({where:{id:id}})
    if(oneSubject) {
        await dbHandler.grade.destroy({where:{id:id}})
        return res.json({'message':"sikeres törlés"}).end()
    }
    res.json({'message':'Nincs ilyen jegy'}).end()
})

server.post("/connection", async (req, res) => {
    await dbHandler.connection.create({
        subjectID: req.body.subjectID,
        userID: req.body.userID
    })
    res.status(201).json({ "message":"Felhasználó sikeresen hozzáadva a tantárgyhoz"}).end()
})
server.get("/connection", async (req,res) => {
    res.json(await dbHandler.connection.findAll()).end()
})
server.delete('/connection/:id', Auth(), async (req,res) => {
    const id = req.params.id
    const oneSubject = await dbHandler.connection.findOne({where:{id:id}})
    if(oneSubject) {
        await dbHandler.connection.destroy({where:{id:id}})
        return res.json({'message':"sikeres törlés"}).end()
    }
    res.json({'message':'Nincs ilyen csatlakozás'}).end()
})


server.get('/titok', Auth(), (req, res) => {
    return res.json({ 'titok': szupertitkos,'felhasználó':req.username }).end()
})

server.get("/adat", Auth(), (req, res) => {
    return res.json({ 'message': 'Az adatok biztonságban vannak' }).end()
})

server.post("/login", async (req, res) => {
    const oneUser = await dbHandler.user.findOne({
        where: {
            username: req.body.username,
            password: req.body.password
        }
    })
    if (!oneUser) {
        return res.status(404).json({ 'message': 'nincs ilyen felhasználó - jelszó páros' }).end();
    }
    const encodedToken = JWT.sign({ username: oneUser.username }, titkoskulcs, { expiresIn: '1h' })
    res.status(200).json({ "message": 'sikeres bejelentkezés', token: encodedToken }).end()
})
server.post("/reg", async (req, res) => {
    const oneUser = await dbHandler.user.findOne({
        where: {
            username: req.body.username
        }
    })
    if (oneUser) {
        return res.status(400).json({ 'message': 'már létezik ilyen felhasználó' }).end();
    }
    await dbHandler.user.create({
        username: req.body.username,
        password: req.body.password
    })
    res.status(201).json({ "message": 'Felhasználó sikeresen létrehozva' }).end()
})





server.listen(3000, () => console.log("A szerver a 3000-es porton fut"))