import Department from '../models/Department.js'

const getDepartments = async (req,res) => {
    try{
        const departments = await Department.find()
        return res.status(200).json({success:true, departments})
    }catch(error){
        return res.status(500).json({success:false, error:error.message || "get department server error"})
    }

}
const addDepartment = async (req,res) => {
    try{
        const {dep_name, description}= req.body;
        const newDep = new Department({
            dep_name,
            description
        })
        await newDep.save()
        return res.status(200).json({success: true, department: newDep})
    }
    catch(error){
        return res.status(500).json({success: false, error:error.message || 'add department sever error'})
    }
    
}


const getDepartment = async (req,res)=>{
    try{
        const{id}  = req.params;
        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({success:false, error: 'Invalid department id'});
        }
        const department = await Department.findById(id)
        if(!department){
            return res.status(404).json({success:false, error: 'Department not found'});
        }
        return res.status(200).json({success:true, department})
    }catch(error){
        return res.status(500).json({success:false, error: error.message || "get department server error"})
    }
}

const updateDepartment = async (req,res)=>{
    try{
        const{id}  = req.params;
        if(!mongoose.isValidObjectId(id)){
            return res.status(400).json({success:false, error: 'Invalid department id'});
        }
        const {dep_name, description} =req.body;
        const updateDep = await Department.findByIdAndUpdate(
            id,
            { dep_name, description },
            { new: true }
        )
        if(!updateDep){
            return res.status(404).json({success:false, error: 'Department not found'});
        }
        return res.status(200).json({success: true, department: updateDep})
    }catch(error){
        return res.status(500).json({success:false, error: error.message || "edit department server error"})
    }
}
export  {addDepartment,getDepartments, getDepartment ,updateDepartment}

