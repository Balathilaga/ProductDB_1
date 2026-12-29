
//Find products with price greater than 5000.
use("productDB")
db.products.find({price:{$gt:5000}})


//Find products with price less than 2000.
use("productDB")
db.products.find({price:{$lt:2000}})

//Find products with price greater than or equal to 10000.
use("productDB")
db.products.find({price:{$gte:10000}})

//Find products with price less than or equal to 3000.
use("productDB")
db.products.find({price:{$lte:3000}})

//Find products whose quantity is not equal to 10.
use("productDB")
db.products.find({quantity:{$ne:10}})

//Find products with price between 1000 and 5000.
use("productDB")
db.products.find({price:{$gte:1000,$lte:5000}})
