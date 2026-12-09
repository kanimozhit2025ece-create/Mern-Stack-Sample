const rateLimit=require('express-rate-limit');

const limiter=rateLimit({
    windowMs:60*1000,
    limit:20,
    message:{
        success:false,
        message:"To Many Request ,Please Try Again Later"
    }
})

module.exports=limiter



