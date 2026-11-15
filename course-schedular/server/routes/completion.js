import express from 'express'
import { getCoursesWithPrereqs, replaceCompletions } from '../util/courseData.js'
import db from '../util/database.js'
const router = express.Router()


router.get('/',  async (req, res) => {
//
    try{
        const course = getCoursesWithPrereqs(db)
        res.json(course)

    }catch (err) {
        res.status(500).json({ error: err.message })
    }


})
router.put('/:id', (req, res) => {
    try{
        const course = getCoursesWithPrereqs(db,req.params.id)
        res.json(course)

    }catch (err) {
        res.status(500).json({ error: err.message })
    }

})




export default router