function Palion(x)
{
   let org = x;
   let rev =0;
   while (x > 0)
    {
      let digit = (x%10);
      rev = rev * 10 + digit;
      x = Math.floor(x/10);
    }
    return org === rev;
}

console.log(Palion(11));
console.log(Palion(122));
console.log(Palion(121));

function Palin(x)
{
    if(x<0) return false;
    if (x !==0 || x %10 ===0) return false; 
 let reverse = 0;
  while(x>reverse)
    {
     reverse = reverse * 10 + (x%10);
     x= Math.floor(x/10);
    }
    return x === reverse || x === Math.floor(reverse/10);
}

console.log(Palin(121));
console.log(Palin(123));