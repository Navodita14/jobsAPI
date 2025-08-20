const mongoose= require('mongoose')

const JobSchema= new mongoose.Schema({
    company:{
        type:String,
        required:[true,'Please provide Company'],
        maxlength:50
    },
    position:{
        type:String,
        required:[true,'Please provide position'],
        maxlength:100
    },
    status:{
        type:String,
        enum:['interview','declined','pending','accepted'],
        default:'pending'
    },
    createdBy:{
        type: mongoose.Types.ObjectId,
        ref:'User',
        required:[true,'GiveUser']
    }
},{timestamps:true})

module.exports=mongoose.model('Jobs', JobSchema)