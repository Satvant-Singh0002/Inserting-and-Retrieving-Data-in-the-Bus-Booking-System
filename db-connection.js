const mysql =require('mysql2');
const connection = mysql.createConnection({
    host:'localhost',
    user:'root',
    password:'sat2002',
    database:'testdb'

})
connection.connect((err)=>{
    if(err){
        console.log(err);
        return;
    }
    console.log("connection has been established successfully");

    const createUserTableQuery=`CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255) NOT NULL,
      email VARCHAR(255) NOT NULL,
      phone VARCHAR(20)NOT NULL)`
      connection.execute(createUserTableQuery,(err)=>{
        if(err){
            console.log(err);
            connection.end();
            return;
        }
        console.log("users table has been created successfully");
      })
      const createBusTableQuery=`CREATE TABLE IF NOT EXISTS buses (
      bus_id INT PRIMARY KEY AUTO_INCREMENT,
    bus_name VARCHAR(100),
    source VARCHAR(100),
    destination VARCHAR(100),
    total_seats INT,
    available_seats INT)`
        connection.execute(createBusTableQuery,(err)=>{
         if(err){
            console.log(err);
            connection.end();
            return;
         }
         console.log("buses table has been created successfully");
      })
})
module.exports = connection;