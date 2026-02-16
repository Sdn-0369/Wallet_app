const express = require("express");
const mainRouter = require("./routes/index");
const cors = require("cors");
require("./db");


const app = express();
app.use(cors());
app.use(express.json());



app.use("/api/v1",mainRouter)// app.use is also used to redirect the requests with specific url to the router folder code


app.listen(3003);

