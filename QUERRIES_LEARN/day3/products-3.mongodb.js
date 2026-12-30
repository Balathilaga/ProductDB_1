// Find Electronics products with price greater than 20000.
use ("productDB")
db.products.find({
    $and:[
        {price:{$gte:20000}},{category: {$in:["Electronics"]}}
    ]
})

//Find products belonging to Fashion OR Accessories.
use ("productDB")
db.products.find({
    $or:[
        {category:{$in:['Fashion']}},{category:{$in:["Accessories"]}}
    ]
})


//Find products from Nike OR Puma brands.
use ("productDB")
db.products.find({
    $or:[
        {brand:{$in:["Nike"]}},{bramd:{$in:["Puma"]}}
    ]
})

//Find products with price less than 2000 AND inStock is true
use ("productDB")
db.products.find({
    $and:[
        {price:{$lt:2000}},{isStock:true}
    ]
})

//Find products with price greater than 30000 OR isStock false
use ("productDB")
db.products.find({
    $or:[
        {price:{$gte:30000}},{isStock:false}
    ]
})

//Find products whose price is NOT greater than 5000.
use ("productDB")
db.products.find({
    $nor:[
        {price:{$gte:5000}}
    ]
})




