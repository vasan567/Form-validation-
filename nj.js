const form=document.getElementById("form");
const username=document.getElementById("username");
const email=document.getElementById("email");
const Password=document.getElementById("Password");
const Password2=document.getElementById("Password2");

function checkRequired(inputs) {
    inputs.forEach((input) => {
        if(input.value.trim()===""){
            //error
            errorInput(input, `${getName(input)} is required`);
        }else{
            //success
            successInput(input);
        }
    });
}

function getName(input){
    return input.id.charAt(0).toUpperCase()+input.id.slice(1);
}


function errorInput(input, message){
    const formGroup=input.parentElement;
    formGroup.className="form-group error";
    const p=formGroup.querySelector("p");
    p.innerText=message;
}
function successInput(input){
    const formGroup=input.parentElement;
    formGroup.className="form-group success";
    const p=formGroup.querySelector("p");
    p.innerText="";
}


form.addEventListener("submit",function(e){
    e.preventDefault();
    checkRequired([username,email,Password,Password2]);
})

