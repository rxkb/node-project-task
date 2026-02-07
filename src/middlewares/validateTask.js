const validateTask = (req, res, next) => {

    const {text} = req.body; 

    if(!text || text.length < 3){
        res.status(400).json( 
            {
                status:'FAILED',
                message:'Please enter a valid task text.'
            }
        )
    }

    next()
}

module.exports = validateTask

