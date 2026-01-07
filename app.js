const express  = require('express')
const merchentRouter = require('./routes/merchentRoute')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())
// app.enable('trust proxy');
// app.use((req, res, next) => {
//   if (req.secure) return next();
//   res.redirect(`https://${req.headers.host}${req.url}`);
// });

app.use('/',merchentRouter)


app.listen(5001,"0.0.0.0",()=>{
    console.log("App listning on port 4000")
})