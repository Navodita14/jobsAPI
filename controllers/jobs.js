
const getAllJobs = async (req , res)=>{
    res.send('getAllJobs')
}
const getJob = async (req , res)=>{
    res.send('getJobs')
}
const createJob = async (req , res)=>{
    res.send(req.user)
}

const editJob = async (req , res)=>{
    res.send('editJob')
}

const deleteJob = async (req , res)=>{
    res.send('deleteJob')
}

module.exports={getAllJobs, getJob,createJob, editJob, deleteJob}
