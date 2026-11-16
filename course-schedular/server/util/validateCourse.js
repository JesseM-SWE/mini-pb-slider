// util/validateCourses.js
// Shared validation for POST and PUT -- returns an error string or null
function validateCourses(body) {
    const { title, number , credits, prerequisites = []   } = body


    if (!title ) {
        return 'title is required'
    }
    if (!number ) {
        return 'number is required'
    }
   if(!Number.isInteger(credits) || credits <= 0){
       return 'credits must be a positive integer'
   }

    if (!Array.isArray(prerequisites) ) {
        return 'Prerequisites must be an array of course IDs'
    }
    return null   // null means valid
}


export default validateCourses
