
function totalFine( fare ) {
if((typeof fare != 'number') || (fare <= 0))
    return "Invalid";

   var fine = fare+ fare*(20/100) +30;  
   return fine;   
}

 const result = totalFine("65");
 console.log(result);

