const express = require("express");
const exphbs = require("express-handlebars");

//Creamos el servidor de aplicaciones
const app = express()

//Cache
//app.enable("view cache");

//******Configuración de Handlebars *****/

//https://expressjs.com/en/5x/api.html#app.engine

app.engine("handlebars", exphbs.engine());
app.set("view engine", "handlebars");

app.get('/', (req, res) => {
  res.send('home');
});

app.get("/clientes", (req, res)=>{
    res.render("clientes")
})

app.listen(3000);