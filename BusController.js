const db=require('../utils/db-connection');
const addUser=(req,res)=>{
    const {name,email,phone}=req.body;
    const insertUserQuery=`insert into users(name,email,phone) values(?,?,?)`;
    db.execute(insertUserQuery,[name,email,phone],(err,result)=>{
        if(err){
            console.log(err);
            res.status(500).send("Error adding user");
            db.end();
            return;

        }
        res.status(200).send("user added successfully");
    })

} 
const addBus=(req,res)=>{
    const {bus_name,source,destination,total_seats,available_seats}=req.body;
    const insertBusQuery=`insert into buses(bus_name,source,destination,total_seats,available_seats) values(?,?,?,?,?)`;
    db.execute(insertBusQuery,[bus_name,source,destination,total_seats,available_seats],(err,result)=>{
        if(err){
            console.log(err);
            res.status(500).send("Error adding busDetails");
            db.end();
            return;

        }
        res.status(200).send("busDetails added successfully");
    })
}
const getUser=(req,res)=>{
    const {id}=req.params;
    const getUserQuery=`select * from users where id=?`;
    db.execute(getUserQuery,[id],(err,result)=>{
        if(err){
            console.log(err);
            res.status(500).send("database error while fetching user ");
            db.end();
            return;
        }
        if(result.length === 0 ){
            res.status(404).send(`user not found with id ${id}`);
            return;
        }
        res.status(200).json(result[0]);
    })
}
const getBuses=(req,res)=>{
    const {seats}=req.params;
    const getBusQuery=`select * from buses where available_seats >=?`;
    db.execute(getBusQuery,[seats],(err,result)=>{
        if(err){
            console.log(err);
            res.status(500).send("database error while fetching buses ");
            db.end();
            return;
        }
        res.status(200).json(result);
    })
}
module.exports={
    addUser,
    addBus,
    getUser,
    getBuses
}

