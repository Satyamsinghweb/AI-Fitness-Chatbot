
const API_KEY = "AIzaSyCzQ022GDRjUePgYMB5JLfQwZJ7DwKabo8";

function cleanText(text){
return text
.replace(/#/g,"")
.replace(/\*\*/g,"")
.replace(/\*/g,"")
.replace(/\n/g,"<br>");
}

async function sendMessage(){

let input=document.getElementById("input").value;

if(!input) return;

let chat=document.getElementById("chat");

chat.innerHTML+=`<p class="user"><b>You:</b> ${input}</p>`;

try{

const response = await fetch(
`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${API_KEY}`,
{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
contents:[
{
parts:[
{
text:`You are a professional fitness coach. Give short clear answers. ${input}`
}
]
}
]
})
});

const data = await response.json();

console.log(data);

let reply=data.candidates?.[0]?.content?.parts?.[0]?.text || "No response";

reply=cleanText(reply);

chat.innerHTML+=`<p class="bot"><b>Fitness Bot:</b> ${reply}</p>`;

}catch(err){

console.error(err);

chat.innerHTML+=`<p class="bot">Error connecting to AI</p>`;

}

document.getElementById("input").value="";

chat.scrollTop=chat.scrollHeight;

}

document.getElementById("input")
.addEventListener("keypress",function(e){

if(e.key==="Enter"){
sendMessage();
}

});