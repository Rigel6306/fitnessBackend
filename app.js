const express  = require('express')
const merchentRouter = require('./routes/merchentRoute')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

app.use('/',merchentRouter)


app.listen(4000,()=>{
    console.log("App listning on port 4000")
})