export function  onlyCharacter( str ) {
          if(typeof str !== 'string')
            return "Invalid";
    
            const result=str.replace(/\s+/g, '');
            return result.toUpperCase();
          }

 const res = onlyCharacter("Serv er : : Do wn");
 console.log(res);


