const ensureAuthenticated = require('../Middlewares/Auth');


const router=require('express').Router();



router.get('/', ensureAuthenticated,(req,res)=>{
    console.log('..........login user detail',req.user);

    res.status(200).json([
        {
            name:"mobile",
            price:10000
        },
        {
            name:"tv",
            price:11100
        }

    ])
});


module.exports=router;