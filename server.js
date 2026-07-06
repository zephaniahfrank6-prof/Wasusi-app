const express = require('express');
const Datastore = require('nedb');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

const database = new Datastore('wasusi.db');
database.loadDatabase();

app.post('/sajili-haraka', (req, res) => {
    const msusi = req.body;
    database.insert(msusi, (err, doc) => {
        if (err) return res.status(500).send("Kosa");
        res.json({ status: "success" });
    });
});

app.get('/wasusi', (req, res) => {
    database.find({}, (err, data) => {
        let html = `<h1>Wasusi App - Imeandaliwa na Profesa Zephaniah</h1>`;
        html += `<ul>${data.map(d => `<li>${d.jina} - ${d.mtindo} (Tsh ${d.bei})</li>`).join('')}</ul>`;
        html += `<br><a href="/">Rudi nyuma</a>`;
        res.send(html);
    });
});

app.listen(3000, () => console.log("Mtambo unadunda vizuri kwenye Port 3000!"));
