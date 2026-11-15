import dotenv from 'dotenv'
import express from 'express'
import cors from 'cors'

import database from './util/database.js'
import courses from './routes/courses.js'
import completions from './routes/completion.js'


dotenv.config();

//our express app
const app = express()
const port = process.env.PORT || 3000



//we add our middle ware and cours restriction
app.use(cors({
    origin: `http://localhost:${port}` || 'http://localhost:3000' ,
}))
//this converst to json
app.use(express.json())

app.use('/api/courses',courses)
app.use('/api/completion',completions)



try {
    const connection = await database.getConnection()
    connection.release()

    app.listen(port, () => {
        console.log(`Server started on port ${port}...`)
    })
} catch (error) {
    console.error('Database connection failed:', error)
    process.exit(1)
}