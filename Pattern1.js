function Pattern1(n)
{
   for(let i = 1; i <= n; i++)
    {
        let repCount = n - i + 1;
        let row = "";
        for(let j = n; j >= 1; j--)
            {
              for(let k = 1; k <= repCount; k++){row += j;}    
            }
            console.log(row);
    }
}
Pattern1(3);
// n = 3;
// output 
// 333222111
// 332211
// 321