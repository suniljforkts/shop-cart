let counter=0
let i=0
const allProducts=[{pid:100,pname:"Mango",price:600,qty:1,imageUrl:"./images/mango.jpg"},
    {pid:101,pname:"orange",price:400,qty:1,imageUrl:"./images/orange.jpg"},
    {pid:102,pname:"Banana",price:60,qty:1,imageUrl:"./images/banana.jpg"},
    {pid:103,pname:"Grapes",price:120,qty:1,imageUrl:"./images/grapes.jpg"}
]
var cart=[]

allProducts.map(product=>document.getElementById(i++).innerHTML=
"<span style='display:inline-block;width:50px'>" + product.pid+"</span><span style='display:inline-block;width:70px'>"+product.pname+"</span><span style='display:inline-block;width:60px'> "+product.price+"</span><span style='display:inline-block;width:30px'>  "+product.qty
+"</span><span style='display:inline-block;width:100px'><img src='"+product.imageUrl+"' width=80px height=80px alt='product'></span>"+
 "<button class='btn btn-primary m-2' onclick='increment("+product.pid+")'>AddToCart</button>" )

const increment=(pid)=>{
  let j=10
  const prod=allProducts.find(product=>product.pid===pid)  

  cart=[...cart,prod]
 
  clearCart()  //Clear the cart before showing the cart

  cart.map(product=>document.getElementById(j++).innerHTML=
  "<span style='display:inline-block;width:50px'>" + product.pid+"</span><span style='display:inline-block;width:70px'>"+product.pname+"</span><span style='display:inline-block;width:80px'><i class='bi bi-currency-rupee m-1'></i>"+product.price.toFixed(2)+"</span><span style='display:inline-block;width:30px'>  "+product.qty
+"</span><span style='display:inline-block;width:100px'><img src='"+product.imageUrl+"'  width=80px height=80px alt='product'></span>"+
"<button class='btn btn-success m-2'>+</button><button class='btn btn-warning m-2'>-</button>"
  )

 document.getElementById("red-box").innerHTML=++counter

} //Increment function.:

function clearCart(){
     document.getElementById(10).innerHTML=""
     document.getElementById(11).innerHTML=""
     document.getElementById(12).innerHTML=""
     document.getElementById(13).innerHTML=""
}

const decrement=()=>{
 if(counter>0)
      document.getElementById("red-box").innerHTML=--counter

}