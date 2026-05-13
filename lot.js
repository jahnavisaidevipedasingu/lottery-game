const btn=document.getElementById("btn");
const number=document.getElementById("number");
const container=document.getElementById("container");
const wait=document.getElementById("waiting");
const audio=new Audio("confuse.wav")
btn.addEventListener("click",function (){
    for(let i=1;i<=50;i++)
    {
           document.getElementById(i).classList.remove("winningbox"); 
    }
       
       
       
       const random=Math.random()*50;
    const actualdrawn=Math.floor(random)+1;
    
    
    setTimeout(function(){
        
    const prizewon=document.getElementById("prize")
   
prizewon.textContent=prizes[actualdrawn-1];
        number.textContent=actualdrawn;
           
           clearInterval(id);
           for(let i=1;i<=50;i++)
    {
           document.getElementById(i).classList.remove("confusebox"); 
    }
           
        document.getElementById(actualdrawn).classList.add("winningbox");
     
    },5000);
    number.textContent=`please wait `;
    
 const id=  setInterval(function(){
        
                const random=Math.random()*50;
    const actualdrawn=Math.floor(random)+1; 
                
          for(let i=1;i<=50;i++)
    {    if(i==actualdrawn){
           audio.play();
          document.getElementById(actualdrawn).classList.add("confusebox"); 
    }else{
                  
           
           document.getElementById(i).classList.remove("confusebox"); 
           }
    }
          

      
          
   },1000)  


})

let prizes = [
  "₹100 Cash",
  "Toy Car",
  "Chocolate Box",
  "₹500 Cash",
  "Smartphone Cover",
  "Book",
  "Headphones",
  "₹50 Cash",
  "Gift Voucher",
  "Watch",
  "Teddy Bear",
  "Bluetooth Speaker",
  "Movie Ticket",
  "₹200 Cash",
  "Puzzle Game",
  "Perfume",
  "Sunglasses",
  "₹1000 Cash",
  "Board Game",
  "Fitness Band",
  "Digital Clock",
  "Lamp",
  "Shopping Voucher",
  "Laptop Bag",
  "Wireless Mouse",
  "Travel Mug",
  "Notebook Set",
  "Gaming Mousepad",
  "₹250 Cash",
  "Keychain",
  "Water Bottle",
  "Portable Charger",
  "Desk Organizer",
  "Cooking Set",
  "Action Figure",
  "₹300 Cash",
  "Travel Pillow",
  "Mini Backpack",
  "Personalized Mug",
  "Gaming Controller",
  "Camera Strap",
  "Toy Robot",
  "₹750 Cash",
  "Sports Equipment",
  "Pen Set",
  "Bluetooth Earbuds",
  "Digital Photo Frame",
  "Wallet",
  "Backpack",
  "Gift Hamper"
];

prizes.forEach(function(value,i)
{
    const element=`<div class="box" id=${i+1}>${i+1}.${value}</div>`;
    container.insertAdjacentHTML("beforeend",element);
});


