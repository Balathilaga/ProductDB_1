//Display all products.
use("productDB")
db.products.find()

//Display only one product using findOne().
use("productDB")
db.products.findOne()

//Find the product named Laptop.
use("productDB")
db.products.find({ productName: 'Mobile'})

//Find all Electronics products.
use("productDB")
db.products.find({category: 'Electronics'})

//Find all Fashion products.
use("productDB")
db.products.find({category: 'Fashion'})

//Find products from Nike brand.
use("productDB")
db.products.find({brand: 'Nike',})

//Find all products that are in stock.
use("productDB")
db.products.find({isStock:true})

//Find all products that are out of stock.
use("productDB")
db.products.find({isStock:false})
