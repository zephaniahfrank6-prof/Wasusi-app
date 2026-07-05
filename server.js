const express = require('express');
const Datastore = require('nedb');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const database = new Datastore('wasusi.db');
database.loadDatabase();

app.get('/wasusi', (req, res) => {
    database.find({}, (err, data) => {
        if (err) return res.status(500).send(err);
        res.json(data);
    });
});

app.post('/sajili-haraka', (req, res) => {
    const msusiMpya = {
        jina: req.body.jina || "Neema",
        mtindo: req.body.mtindo || "Mabutu",
        bei: parseInt(req.body.bei) || 15000
    };

    database.insert(msusiMpya, (err, doc) => {
        if (err) return res.status(500).send(err);
        res.json(doc);
    });
});

app.listen(3000, () => {
    console.log("Mtambo unadunda vizuri kwenye Port 3000!");
});
