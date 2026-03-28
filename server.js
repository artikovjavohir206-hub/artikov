const express = require("express"); 

const app = express(); 

//params => 
// http://localhost:3001/users

app.use(express.json()); 

app.get("/users/:userName", (req, res)  => {
    console.log(req.params);
});

// body 

app.post("/x", (req, res) => {
    const data = req.body;
    if(data.role && data.role  === "admin" ){
        // DB baza ma'lumotni yozaman ortga javob qaytaraman 
        res.status(200).send("bi klent tizimga admin sifatida kirmoqchi");
    }else {
        res.status(400).send("Bu klient tizimda yoq")
    }
});

app.get("/product", (req, res) => {
    const {page, limit, search}  = req.query;

    console.log(page, limit, search);
    // DB search => barcha producni ichidan search 
    // limit 30 
    // page => 
});

app.get("/u", (req, res ) => { }); 

app.listen(3000, () => {
    console.log("server create !!!");
});

