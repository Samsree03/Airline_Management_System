function register(event){
    event.preventDefault();
    const f_name= document.getElementById("fname").value;
    const lname= document.getElementById("lname").value;
    const dob= document.getElementById("date").value;
    const add= document.getElementById("address").value;
    const contact= document.getElementById("contact").value;
    const email= document.getElementById("email").value;
    
    const errordob=document.getElementById("errordob");
    const errorcont=document.getElementById("errorcont");
    const erroremail=document.getElementById("erroremail");
    
    let val=true;

    errordob.textContent="";
    erroremail.textContent="";
    errorcont.textContent="";
    

    if ((f_name === "") || (lname === "") || (dob === "") || (add === "")|| (contact === "")) {
        alert("All fields are mandatory!");
        val=false;
        return;
    }
    if (new Date(dob)<= new Date("1924-01-01")){
        errordob.textContent="Choose a date greater than 1/1/1924";
        errordob.style.color="red";
        val=false;

    }
    
    if (!/^\d{10}$/.test(contact)){
        errorcont.textContent="Enter a valid contact number";
        errorcont.style.color="red";
        val=false;

        
    }
    
    if(!/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email)){s
        erroremail.textContent="Enter a valid mail id";
        erroremail.style.color="red";
        val=false;

    }
    
    if (!val) return;
    
    let fname= document.getElementById("fname").value.trim();
    let Pid= Math.floor(1000+Math.random()*7000);
    let password=fname.substring(0,4)+"@123";

    document.getElementById("displayPID").textContent= Pid;
    document.getElementById("displayPass").textContent= password;
    
    document.getElementById("regform").style.display="none";
    document.getElementById("ack").style.display="block";
    
    localStorage.setItem("Pid",Pid);
    localStorage.setItem("password",password);
    
    localStorage.setItem("fname",f_name);
    localStorage.setItem("lname",lname);
    localStorage.setItem("dob",dob);
    localStorage.setItem("email",email);
    localStorage.setItem("address",add);
    localStorage.setItem("contact",contact);

}

function resetting(){
    if(confirm("Do you want to reset all fields?")){
        document.getElementById("regform").reset();
        document.getElementById("errordob").textContent="";
        document.getElementById("erroremail").textContent="";
        document.getElementById("errorcont").textContent="";
    }

}

function login(){
              window.location.href="login.html"
            }