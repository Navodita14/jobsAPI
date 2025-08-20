const User= require('../models/User')
const {StatusCodes}= require('http-status-codes')
const jwt= require('jsonwebtoken')
const {BadRequestError, UnauthenticatedError}= require('../errors')
// const bcrypt= require('bcryptjs')

const register = async (req , res)=>{
    try {
        const{name , email , password}= req.body
    // if(!name||!email||!password){
    //     throw new BadRequestError('Please provide name, email, password')
    // }

    // const salt= await bcrypt.genSalt(10);
    // const hashedPassword= await bcrypt.hash(password,salt)


    // const tempUser ={name, email, password:hashedPassword}
    const user= await User.create({...req.body})
    // const token= jwt.sign({userI:user._id, name:user.name}, process.env.JWT_SECRET,{
    //     expiresIn:'30d',
    // })
    
    
    res.status(StatusCodes.CREATED).json({user:{name:user.getName()},token: user.createToken()})
    } catch (error) {
        console.log(error);
        
    }
   
}

const login = async (req , res)=>{
        const {email, password}= req.body
    if(!email||!password){
        throw new BadRequestError('Please enter email and password')
    }

    const user=await User.findOne({email})

    if(!user){
        throw new UnauthenticatedError('Invalid Credentials')
    }

    const isPassMatch= await user.comparePass(password)
    if(isPassMatch){

        const token= user.createToken()
    res.json({user:user.getName(), token})
    }else{
        throw UnauthenticatedError(`Password Icorrect`)
    }
    
}

module.exports={
    register,login
}