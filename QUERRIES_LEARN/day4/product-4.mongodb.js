use ("productDB")
db.products.find()


//Change the Laptop price to 60000.
use ("productDB")
db.products.updateOne({"productName": "Laptop"},{$set:{price:60000}})

//Change the Mobile quantity to 25.
use ("productDB")
db.products.updateOne({productName: 'Mobile'},{$set:{ quantity:25}})

//increase the quantity of all products by 5 using $inc.
use ("productDB")
db.products.updateMany({},{$inc:{ quantity:5}})


//Change all Fashion products to inStock false.
use ("productDB")
db.products.updateOne({category: "Fashion"},{$set:{isStock:false}})

//Add a new field called discount with value 10 to Laptop.
use ("productDB")
db.products.updateOne({productName: "Laptop"},{$set:{discount:10}})


//Update one product using findOneAndUpdate() and return the updated document.
use ("productDB")
db.products.findOneAndUpdate({"brand": "HP"},
    {$set:{price:55000}},{returnNewDocument:true})


    //delete and deleteMany
    //Delete the Sunglasses product.
    use ("productDB")
    db.products.deleteOne({productName:"Sunglasses"})

    //Delete all products belonging to Accessories.
    use ("productDB")
    db.products.deleteMany({"category": "Accessories"})

    //Delete products whose quantity is 0.
    use ("productDB")
    db.products.deleteMany({"isStock": false})

    