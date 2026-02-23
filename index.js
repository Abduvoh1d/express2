import express, { json } from "express"
import cors from "cors"

const app = express()
app.use(cors())
app.use(express.json())

const users = [
    {
        id: 1,
        name: "John",
        age: 25
    },
    {
        id: 2,
        name: "Bek",
        age: 18
    },
    {
        id: 3,
        name: "Max",
        age: 32
    }
]

app.get("/", (req, res) => {
    res.send("Hello from server!")
})

app.get("/users", (req, res) => {
    res.status(200).json(users)
})

app.post("/users", (req, res) => {
    try {
        if (!req.body.name || !req.body.age) {
            res.status(400).send("Foydalnuvchi toliq ma'lumot kiriting")
            return
        }

        users.push(req.body)
        res.status(201).json({ users })
    } catch (error) {
        console.error(error);
        res.status(500)
    }
})

app.put("/users/:id", (req, res) => {
    try {
        const userId = parseInt(req.params.id)
        let { name, age } = req.body

        const userIndex = users.findIndex((user) => user.id === userId)

        if (userIndex === -1) {
            return res.status(404).json({ message: "User not found" })
        }

        name = name || users[userIndex].name
        age = age || users[userIndex].age

        users[userIndex] = { id: userId, name, age }

        res.status(200).json(users[userIndex])
    } catch (error) {
        res.status(500).json({ message: "Sever error" })
    }
})

app.delete("/users/:id", (req, res) => {
    try {
        const userId = parseInt(req.params.id)
        const userIndex = users.findIndex(user => user.id == userId)
        console.log(userIndex);

        if (userIndex == -1) {
            return res.status(404).json({ message: "User not found" })
        }

        users.splice(userIndex, 1)

        res.status(200).json({ message: "User successful deleted" })
    } catch (error) {
        res.status(500).send("Sever error")
    }
})

app.get("/search", (req, res) => {
    const name = req.query.name ? req.query.name.toString().toLocaleLowerCase() : null
    const age = req.query.age ? parseInt(req.query.age) : null
    let filterUser = users

    if (name) {
        filterUser = filterUser.filter((user) => {
            return user.name.toLocaleLowerCase().includes(name)
        })
    }

    if (age) {
        filterUser = filterUser.filter((user) => {
            return user.age === age
        })
    }

    res.status(200).json(filterUser)
})


app.listen(4200, () => {
    console.log("Server is running on http://localhost:4200");
})