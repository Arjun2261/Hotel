const express = require('express')
const router = express();

const Person = require('./../models/person');
const { json } = require('body-parser');

router.get('/',async (req, res)=>{
    try{
        const data = await Person.find();
        console.log('Data Fatch');
        res.status(200).json(data);
    }catch(error){
        console.log("Error in Data Fatching");
        res.status(404).json('Internal Server Error');
    }
});

router.post('/',async(req, res)=>{
    try{
        const personData = req.body;
        const newPerson = new Person(personData);

        const personResponse = await newPerson.save();
        res.status(200).json(personResponse);
    }catch(error){
        res.status(404).json('Internal Server Error');
    }

});

router.get('/:workType',async(req, res)=>{
    try{
        const workType = req.params.workType;
        if(workType == 'chef' || workType == 'manager' || workType == 'waiter' || workType == 'owner'){
            const workresponse = await Person.find({work : workType});
            res.status(200).json(workresponse);
        }else{
        res.status(404).json('Invalide work Type');
        }
    }catch(error){
        console.log('Error in Data Fatching',error);
        res.status(404).json('Internal Server Error');
    }
});

router.put('/:id',async (req, res)=>{
    try{
        const personId = req.params.id;
        const updatedPerson = req.body;

        const response = await Person.findByIdAndUpdate(personId, updatedPerson,{
            new : true,
            runValidators : true
        });

        if(!response){
            return res.status(404).json({error :'Person not Found'});
        }

        console.log("Data Updated");
        res.status(200).json(response);
    }catch(error){
        console.log("Error in Data Updating",error);
        res.status(404).json('Internal Server Error');
    }
});

router.delete('/:id',async(req, res)=>{
    try{
        const personId = req.params.id;
        
        const response = await Person.findByIdAndDelete(personId);

        if(!response){
            return res.status(404),json({erro:'Person not Found...'});
        }

        console.log('Data deleted');
        res.status(200).json({massage : 'Person deleted successfully...'});
    }catch(error){
        console.log('Error in Data daleted');
        res.status(404).json({error:'Internal Server Error..'}); 
    }
});
module.exports = router;

