import { useState,useEffect } from "react";
import useFetch from "../hooks/useFetch.js";
import CourseCard from "./CourseCard.jsx";
import ProgressSummary from "./ProgressSummary.jsx";

function CourseList() {
    const BASE_URL = import.meta.env.VITE_API_BASE_URL

    const { data, loading, error } = useFetch(`${BASE_URL}/api/courses`);
    const courses = Array.isArray(data) ? data : [];

    const { data: savedCompletions } = useFetch(`${BASE_URL}/api/completions`)
    const [completed, setCompleted] = useState([])

    // NOTE: when the fetch finishes, copy the server's list into editable state
    useEffect(() => {
        if (Array.isArray(savedCompletions)) setCompleted(savedCompletions)
    }, [savedCompletions])


    const [filter, setFilter] = useState("all");
    const [msg, setMsg] = useState("");


    const isAvailable = (course, completed) => {
        return (course.prerequisites ?? []).every(
            (id) => completed.includes(Number(id))
        );
    };

    const completedCount = courses.filter(course => completed.includes(Number(course.id))).length;
    const availableCount = courses.filter(course => !completed.includes(Number(course.id)) && isAvailable(course,completed)).length;
    const lockedCount = courses.filter(course => !completed.includes(Number(course.id)) && !isAvailable(course,completed)).length;

    const filterCourses = courses.filter(course => {

        if(filter === "completed"){
            return completed.includes(Number(course.id));
        }

        if(filter === "remaining"){
            return !completed.includes(Number(course.id));
        }
       return true;
    })

   function handleComplete(course) {
       setMsg("");
        setCompleted((prev)=>{
            const courseID = Number(course.id);
            if(prev.includes(courseID)){
                let newCompleted = prev.filter((id)=>id!== courseID);

                let change = true;
                while(change){

                    const val = newCompleted.filter((id)=>{
                        const course = courses.find((c)=>Number(c.id) === Number(id));
                        return course && isAvailable(course,newCompleted);
                    })
                    change = val.length !== newCompleted.length;
                    newCompleted = val;
                }
                return newCompleted;
            }
            if(!isAvailable(course,prev)){
                return prev;
            }
            return [...prev,course.id];
        })
   }

   async function handleSave() {
       setMsg("");
       try {
           const token = localStorage.getItem("accessToken");
           if (!token) {
               throw new Error('Not logged in!');
           }
           const response = await fetch(`${BASE_URL}/api/completions`, {
               method: "PUT",
               headers: {
                   "Content-Type": "application/json",
                   "Authorization": `Bearer ${token}`
               },
               body: JSON.stringify(completed.map(Number))
           })
           const data = await response.json();
           if(!response.ok){
               throw new Error( data.error || data.message || "save failed")
           }
           setMsg("progress saved")

       } catch (err) {
           setMsg(err.message)
       }

   }

    return (
        <>
            {loading && <p>Loading...</p>}
            {error && <p>{error}</p>}
            <div className="justify-content-start mb-3">
                <ProgressSummary completedCount={completedCount} availableCount={availableCount} lockedCount = {lockedCount} len = {courses.length}/>
            </div>

            <div className={'d-flex justify-content-between align-items-center mb-3 flex-wrap gap-2'}>

                    <div className="btn-group " role="group">
                        <button type={"button"} className={`btn ${filter ==='all' ?" btn-dark":"btn-outline-dark"}`} onClick={()=>setFilter("all")}>All Courses</button>
                        <button type={"button"} className={`btn ${filter ==='completed' ?" btn-dark":"btn-outline-dark"}`} onClick={()=>setFilter("completed")}>Completed ({completedCount})</button>
                        <button type={"button"} className={`btn ${filter ==='remaining' ?" btn-dark":"btn-outline-dark"}`} onClick={()=>setFilter("remaining")}>Remaining ({courses.length-completedCount})</button>
                    </div>
                <div className="d-flex align-items-center gap-3" role="group">
                    {msg && (<span className = 'text-success' role ="status">{msg}</span>)}
                    <button type={"button"} className="btn btn-success" onClick={handleSave}>Save</button>
                </div>

                </div>



            <div className="row g-3">
                {filterCourses.map((course) => (
                    <div key={course.id} className="col-12 col-md-6 col-lg-4">
                        <CourseCard
                            course={course}
                            courses={courses}
                            isCompleted = {completed.includes(Number(course.id))}
                            isAvailable = {isAvailable(course,completed)}
                            handleComplete = {handleComplete}
                        />
                    </div>

                ))}
            </div>

        </>
    );
}

export default CourseList;
