import express from 'express'
import { getCoursesWithPrereqs, replaceCompletions } from '../util/courseData.js'
import db from '../util/database.js'
const router = express.Router()
const USER_ID = 1;


const isValidCompletionSet = (courses, completed) => {
    return completed.every(id => {
        const course = courses.find(c => c.id === id)
        return course && course.prerequisites.every(p => completed.includes(p))
    })
}

router.get('/',  async (req, res) => {
//
    try{
       const[row] = await db.query('SELECT course_id FROM completions WHERE user_id = ?',[USER_ID])
        const completed = row.map(r=>r.course_id)
        res.json(completed).status(200)

    }catch (err) {
        res.status(500).json({ error: err.message })
    }
})



router.put('/', async (req, res) => {
    const completed = req.body;
    if (!Array.isArray(completed) || !completed.every(id => Number.isInteger(id))) {
        return res.status(400).json({
            error: "Invalid completion data"
        });
    }

    try {
        const courses = await getCoursesWithPrereqs(db)
        if(!isValidCompletionSet(courses, completed)){
            return res.status(400).json({
                error: "Invalid Course ID or Prerequisites"
            })
        }
        await replaceCompletions(db, USER_ID, completed)
        return  res.status(200).json(completed)
    } catch (err) {
        res.status(500).json({error: err.message})
    }

})




export default router