const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(
    "mongodb://akshara:Akak4812@ac-kaukwea-shard-00-00.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-01.dz9thle.mongodb.net:27017,ac-kaukwea-shard-00-02.dz9thle.mongodb.net:27017/petkenneldb?ssl=true&replicaSet=atlas-9gt2a1-shard-0&authSource=admin&appName=Cluster0"
).then(() => {
    console.log("MongoDB Connected");
}).catch((error) => {
    console.log(error);
});

const Pet = mongoose.model("Pet", new mongoose.Schema({
    booking_id: String,
    pet_name: String,
    pet_type: String,
    breed: String,
    age: String,
    weight: String,
    vaccination_status: String,
    owner_name: String,
    owner_phone: String,
    owner_email: String,
    check_in_date: String,
    check_out_date: String,
    kennel_number: String
}));

app.get("/", (req, res) => {
    res.send("Pet Kennel API Running");
});

app.post("/add_pet", async (req, res) => {
    try {
        await Pet.create(req.body);
        res.json({ status: "success" });
    } catch (err) {
        res.json({ status: "failed", error: err.message });
    }
});

app.post("/view_pet", async (req, res) => {
    try {
        const pets = await Pet.find();
        res.json(pets);
    } catch (err) {
        res.json({ status: "failed", error: err.message });
    }
});

app.listen(3000, () => {
    console.log("Server Started");
});