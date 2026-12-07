import "./App.css"
import {Routes, Route} from "react-router-dom";
import CourseList from "./components/CourseList.jsx";
import NavBar from "./components/NavBar.jsx";
import HomePage from "./pages/HomePage.jsx"
import RequireAuth from './components/RequireAuth'
import Login from './pages/LoginPage.jsx'
import Register from './pages/RegisterPage.jsx'

import ProgressSummary from './components/ProgressSummary.jsx'

import AboutPage from "./pages/AboutPage.jsx"

function App() {
  return (
    <>
        <NavBar />
        <Routes>
            <Route path="/" element={<CourseList />} />
            <Route path="/home" element={
                                 <RequireAuth>
                                    <HomePage />
                                </RequireAuth>
                            } />

            <Route  path="/about" element={<AboutPage />} />
            <Route path="/login"    element={<Login    />} />
            <Route path="/register" element={<Register />} />

        </Routes>

    </>
  )
}

export default App
