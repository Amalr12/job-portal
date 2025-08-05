import React from 'react'
import { useState } from 'react';
import Button from 'react-bootstrap/Button';
import Form from 'react-bootstrap/Form';
import Modal from 'react-bootstrap/Modal';
import { addJobDataAPI, getEditJobDataAPI, updateEditJobDataAPI } from '../Service/allApi';

function ManageJob({ isEdit, setIsJobAdded, jobId,setisJobUpdated }) {
  console.log(jobId);

  const [show, setShow] = useState(false);
  //add data
  const [jobData, setJobData] = useState({
    jobTitle: "",
    company: "",
    location: "",
    salary: "",
    description: ""
  })
  console.log(jobData);
  const handleAddJob = async () => {
    const { jobTitle, company, location, salary, description } = jobData
    if (!jobTitle || !company || !location || !salary || !description) {
      alert(`Fill the data completely`)
    }
    else {
      try {
        const result = await addJobDataAPI(jobData)
        console.log(result);
        setIsJobAdded(result)

      } catch (error) {
        console.log(error);

      }
    }
  }

  const getEditJobData = async () => {
    try {
      const result = await getEditJobDataAPI(jobId)
      console.log(result);
      setJobData(result.data)

    } catch (error) {
      console.log(error);

    }
  }

   const handleUpdateJob = async () => {
    const { jobTitle, company, location, salary, description } = jobData
    if (!jobTitle || !company || !location || !salary || !description) {
      alert(`Fill the data completely`)
    }
    else {
      try {
        const result = await updateEditJobDataAPI(jobId,jobData)
        console.log(result);
        handleClose()
        setisJobUpdated(result)

      } catch (error) {
        console.log(error);

      }
    }
  }


  const handleClose = () => setShow(false);
  const handleShow = () => {
    getEditJobData()
    setShow(true)
  };
  return (
    <>
      {isEdit ?
        <Button variant="primary" onClick={handleShow}>
          Edit Job
        </Button> :
        <Button variant="primary" onClick={handleShow}>
          Add Job
        </Button>}


      <Modal show={show} onHide={handleClose}>
        <Modal.Header closeButton>
          {isEdit ? <Modal.Title>Edit Job</Modal.Title> :
            <Modal.Title>Add Job</Modal.Title>}
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Job title</Form.Label>
              <Form.Control onChange={(e) => setJobData({ ...jobData, jobTitle: e.target.value })}
                value={jobData?.jobTitle}
                type=""
                placeholder="Enter job title"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Company</Form.Label>
              <Form.Control onChange={(e) => setJobData({ ...jobData, company: e.target.value })}
                value={jobData?.company}
                type=""
                placeholder="Company Name"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Location</Form.Label>
              <Form.Control onChange={(e) => setJobData({ ...jobData, location: e.target.value })}
                value={jobData?.location}
                type=""
                placeholder="Job Location"
                autoFocus
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="exampleForm.ControlInput1">
              <Form.Label>Salary</Form.Label>
              <Form.Control onChange={(e) => setJobData({ ...jobData, salary: e.target.value })}
                value={jobData?.salary}
                type=""
                placeholder=""
                autoFocus
              />
            </Form.Group>
            <Form.Group
              className="mb-3"
              controlId="exampleForm.ControlTextarea1"
            >
              <Form.Label>Description</Form.Label>
              <Form.Control onChange={(e) => setJobData({ ...jobData, description: e.target.value })}
                value={jobData?.description} as="textarea" rows={3} />
            </Form.Group>

          </Form>
        </Modal.Body>
        <Modal.Footer>
          {isEdit ? <Button variant="secondary" onClick={handleClose}>
            Clear
          </Button> :
            <Button variant="primary" onClick={handleAddJob}>
              Add Job
            </Button>}
          <Button variant="primary" onClick={handleUpdateJob}>
            Update Job
          </Button>
        </Modal.Footer>
      </Modal>
    </>
  )
}

export default ManageJob