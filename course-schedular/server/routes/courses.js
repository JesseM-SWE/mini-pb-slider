import express from 'express'
import db from '../util/database.js'
import  validateCourses  from '../util/validateCourse.js'
const router = express.Router()



router.get('/', async (req, res) => {
// this will get all the books
    try{
        const [rows]  = await db.query('SELECT * FROM courses')
        res.status(200).json(rows)
    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
router.get('/:id', async (req, res) => {

    try{
        const [row] = db.query('SELECT * FROM courses where id = ?',[req.params.id])
        if(row.length === 0){
            res.status(404).json({message:"error course not found"})
        }
        res.json(row).status(200)


    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})

router.post('/', async (req, res) => {

    const error = validateCourses(req.body)
    if (error){
        return res.status(500).json({message:"course was not vaild"})

    }
    const { title, number , credits,description   } = req.body

    try{
        const [res] = await db.query('INSERT INTO courses (title, number , credits,description) VALUES (?,?,?,?)',
            [title,number, parseInt(credits), description])
        const [row] =  await db.query('SELECT * FROM courses WHERE id=?',[res.insertId])
        res.json(row).status(200)

    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
router.put('/:id', async (req, res) => {

    const error = validateCourses(req.body)
    if(error){
        return res.status(404).json({message:"invaild body rees"})
    }
    const { title, number , credits,description   } = req.body
    try{
        const [af] = await db.query('UPDATE  courses SET title = ?, number = ? , credits = ?,description = ? WHERE id = ?',[title,number,parseInt(credits),description,req.params.id])
        if(af.affectedRows === 0){
            return res.status(404).json({error:"there was no update"})

        }
        const [row] = await db.query('SELECT * FROM courses WHERE id=?'[req.params.id])

        res.status(204).json(row)


    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
router.delete('/:id',  async (req, res) => {

    const id = req.params.id

    try{
        const [row] = await db.query('SELECT * FROM courses WHERE id=?',[req.params.id])
        if(row.length === 0) return res.status(404).json({message:"courses not found"})
        await db.query('DELETE FROM courses WHERE id=?',[id])
        res.json(row[0])
    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
export default router;