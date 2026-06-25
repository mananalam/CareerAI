function analyzeResume(){


let file =
document.getElementById("resume").value;



if(file==""){


alert("Please upload resume");


}


else{


document.getElementById("result").innerHTML =

`
<h2>
Analysis Complete
</h2>

<h1>
Resume Score: 85%
</h1>


<p>
Good skills found.
Improve React and Python.
</p>

`;


}



}
function registerUser(){


let name =
document.querySelector(
'input[placeholder="Full Name"]'
).value;



let email =
document.querySelector(
'input[placeholder="Email"]'
).value;



let password =
document.querySelector(
'input[placeholder="Password"]'
).value;




fetch(
"http://127.0.0.1:5000/register",

{


method:"POST",


headers:{

"Content-Type":"application/json"

},



body:JSON.stringify({

name:name,

email:email,

password:password

})


}

)



.then(res=>res.json())


.then(data=>{


alert(data.message);


});



}
function loginUser(){


let email = 
document.querySelector(
'input[placeholder="Enter Email"]'
).value;



let password = 
document.querySelector(
'input[placeholder="Enter Password"]'
).value;



fetch(
"http://127.0.0.1:5000/login",

{


method:"POST",


headers:{

"Content-Type":"application/json"

},



body:JSON.stringify({

email:email,

password:password

})


}


)



.then(res=>res.json())


.then(data=>{


alert(data.message);



if(data.status){


window.location.href="dashboard.html";


}



});



}
function uploadResume(){


let file = 
document.getElementById("resume").files[0];



if(!file){


alert("Please select resume");


return;


}



let formData = new FormData();



formData.append(

"resume",

file

);




fetch(

"http://127.0.0.1:5000/upload_resume",

{


method:"POST",


body:formData


}

)



.then(res=>res.json())


.then(data=>{


alert(data.message);


console.log(data);


});


}