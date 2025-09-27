import express from "express"

const app = express()
const PORT = 8000

// ✅ Add at least one route so Express stays running
app.get("/", (req, res) => {
    res.send("Hello World!")
})

app.get("/mani",(req,res)=>{
    res.send("hi vardhan")
})

app.listen(PORT, () => {
    console.log(`✅ Server running at http://localhost:${PORT}`)
})
