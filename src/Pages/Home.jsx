import React from 'react'
import { Navigate, useNavigate } from 'react-router-dom'

function Home() {
    const navigate =useNavigate()
    return (
        <div>
            
            <div className="row">
                <div className="col-3"></div>
                <div className="col-6">
                    <div className="d-flex text-danger justify-content-center align-items-center w-100 h-100 flex-column">
                        <h1>Job Portal</h1>
                        <p>Lorem ipsum dolor, sit amet consectetur adipisicing elit. Commodi eligendi tempore repudiandae quibusdam, quia voluptas eum. Odit sunt, ratione corrupti dolorum deserunt cum aspernatur eligendi voluptatem nesciunt! Excepturi, sit ratione!</p>
                        <button onClick={()=>navigate("/dashboard")} className='btn btn-primary'>manage Job</button>
                    </div>
                </div>
                <div className="col-3"></div>
            </div>
        </div>
    )
}

export default Home