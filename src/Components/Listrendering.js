

function List(){
const fruits=["apple","orange" ,"grapes" ,"pineapple"];
const letter=["a"]

return(

<div>
    <ol>
        {fruits.map((fruits)=><li>{fruits}</li>)}
        {fruits.filter(fruits=>fruits.startsWith(letter) )}
         {fruits.length}
    
        </ol>
</div>
)}
export default List
