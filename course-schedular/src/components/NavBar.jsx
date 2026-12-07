import React from 'react';
import { Link } from "react-router-dom";
import { NavLink, useNavigate } from 'react-router-dom'

function NavBar() {
    const isLoggedIn = !!localStorage.getItem('accessToken')
    const navigate = useNavigate()
    function handleLogout() {
        localStorage.removeItem('accessToken')
        navigate('/login')
    }

    return (
        <nav className="navbar navbar-dark bg-dark px-4 py-1">

            <Link to="/" className="navbar-brand">
                Aurora CS Course Scheduler
            </Link>

            <ul className="navbar-nav flex-row ms-auto gap-3">

                <li className="nav-item">
                    <Link to="/" className="nav-link">
                        Home
                    </Link>
                </li>

                <li className="nav-item">
                    <Link to="/about" className="nav-link">
                        About
                    </Link>
                </li>



                {isLoggedIn
                    ?
                    (<li className="nav-item">
                        <button onClick={handleLogout} className="nav-link btn btn-link">
                            Logout
                        </button>
                    </li>)
                    : (<>
                            <li className="nav-item">
                                <Link to="/login" className="nav-link">
                                    Login
                                </Link>
                            </li>
                            <li className="nav-item">
                                <Link to="/register" className="nav-link">
                                    Register
                                </Link>
                            </li>
                    </>
                    )

                }

            </ul>

        </nav>
    );
}

export default NavBar;
