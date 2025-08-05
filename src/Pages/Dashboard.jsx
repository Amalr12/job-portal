import React, { useEffect, useState } from 'react'
import JobCard from '../Components/JobCard'
import ManageJob from '../Components/ManageJob'
import { getAllJobDataAPI } from '../Service/allApi'

function Dashboard() {
    const[jobData,setJobData]=useState([])
    const[isJobAdded,setIsJobAdded]=useState()
    const[isJobUpdated,setisJobUpdated]=useState()


    //get all job data
    const getAllJobs = async () => {
        try {
            const result = await getAllJobDataAPI()
            console.log(result);
            setJobData(result.data)
        } catch (error) {
            console.log(error);

        }
    }
    console.log(jobData);
    
    useEffect(() => {
        getAllJobs()
    }, [isJobAdded,isJobUpdated])
    return (
        <div className='container'>
            <div className="d-flex justify-content-between mt-5">
                <h1>Dashboard</h1>
                <button className='btn btn-primary '>
                    <ManageJob  setIsJobAdded={setIsJobAdded}/>
                </button>
            </div>
            <div className="row">
              
                {
                    jobData?.length>0 ? (
                        jobData?.map((job)=>(
                            <div className="col-4">
                                <JobCard setIsJobAdded={setIsJobAdded} job={job} setisJobUpdated={setisJobUpdated}/>
                            </div>
                        ))): 
                    <h4 className='text-center text-danger w-100'>no jobs Added</h4>
                }
            </div>

        </div>
    )
}

export default Dashboard