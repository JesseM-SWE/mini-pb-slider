import express from 'express'
import db from '../util/database.js'
import { getCoursesWithPrereqs } from '../util/courseData.js';
import  validateCourses  from '../util/validateCourse.js'
import authenticateToken from '../util/authenticateToken.js'


const router = express.Router()

// Get all courses
router.get('/', async (req, res) => {
    try{
        const courses = await getCoursesWithPrereqs(db)
        res.status(200).json(courses)
    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
router.get('/:id', async (req, res) => {

    try{
        const courses = await getCoursesWithPrereqs(db,req.params.id)
        if(!courses) {
            return res.status(404).json({
                message:"course not found"
            });
        }
         res.status(200).json(courses);
    }catch (err) {
        res.status(500).json({
            error: err.message
        });
    }
});
//POST: Create a new course
router.post('/',authenticateToken, async (req, res) => {

    const error = validateCourses(req.body)
    if (error){
        return res.status(400).json({error})

    }
    const { title, number , credits,description='',prerequisites = []} = req.body

    try{
        const [result] = await db.query('INSERT INTO courses (title, number , credits,description) VALUES (?,?,?,?)',
            [title,number, parseInt(credits), description])
        // add prereqs
        for(const id of prerequisites){
            await db.query(
                'INSERT INTO prerequisites (course_id, prereq_id) VALUES (?, ?)',
                [result.insertId, id]
            );
        }

       const newCourse = await getCoursesWithPrereqs(db,result.insertId)
        return res.status(201).json(newCourse)

    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
// PUT: Update an existing course
router.put('/:id', authenticateToken ,async (req, res) => {

    const error = validateCourses(req.body)
    if(error){
        return res.status(400).json({error})
    }
    const { title, number , credits,description = '', prerequisites = [] } = req.body;
    const id = req.params.id;
    try{
        const [af] = await db.query('UPDATE  courses SET title = ?, number = ? , credits = ?,description = ? WHERE id = ?',[title,number,parseInt(credits),description,id])
        if(af.affectedRows === 0){
            return res.status(404).json({error:"Course not found"})
        }

        // remove old preq
        await db.query('DELETE FROM prerequisites WHERE course_id=?',[id])

        // add new preq
        for(const prereqId of prerequisites){
            await db.query(
                'INSERT INTO prerequisites (course_id, prereq_id) VALUES (?, ?)',
                [id, prereqId]
            );        }
      const updatedCourse = await getCoursesWithPrereqs(db,id)
        return res.status(200).json(updatedCourse)


    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
// DELETE: Delete a course
router.delete('/:id',  authenticateToken, async (req, res) => {

    const id = req.params.id

    try{
        const [row] = await db.query('SELECT * FROM courses WHERE id=?',[id])
        if(row.length === 0) return res.status(404).json({message:"courses not found"})
        await db.query('DELETE FROM courses WHERE id=?',[id])
        res.json(row[0])
    }catch (err) {
        res.status(500).json({ error: err.message })

    }
})
export default router;