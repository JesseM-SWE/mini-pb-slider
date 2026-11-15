// util/validateCourses.js
// Shared validation for POST and PUT -- returns an error string or null
function validateCourses(body) {
    const { title, number , credits,description   } = body


    if (!title ) {
        return 'title are required'
    }
    if (!number ) {
        return 'number are required'
    }
    if (!credits || isNaN(parseInt(credits))) {
        return 'pages must be a whole number'
    }

    if (!description ) {
        return 'description are required'
    }
    return null   // null means valid
}


export default validateCourses
