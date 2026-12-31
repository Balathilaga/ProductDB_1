//Find products whose names contain the letter 'a'.
use ("productDB")
db.products.find({productName:{$regex:'a'}})

//Find products whose names start with 'L'
use ("productDB")
db.products.find({brand:{$regex:'^L'}})

//Find products whose names end with 'e'.
use ("productDB")
db.products.find({productName:{$regex:'e$'}})

//Find brands containing the letter 'a', ignoring uppercase and lowercase.
use ("productDB")
db.products.find({productName:
  {$regex:'a',$options:'i'}})

  //Find products whose names contain 'oo'.
  use ("productDB")
db.products.find({productName:
  {$regex:'^.o'}})