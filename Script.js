function San(name,email,aadhar,type){
    this.name = name;
    this.email = email;
    this.aadhar = aadhar;
    this.type = type;
}

//add the method to validate the prototype

Display.prototype.validate = function(san){
    if(san.name.length<2 || san.email.length<5 || san.aadhar.length<12){
        return false
    }
    else{
        return true
    }
}

//clear form

Display.prototype.clear = function(){
    let sanForm = document.getElementById('registrationform');
    sanForm.reset();
}

Display.prototype.add = function(san){
    tableBody = document.getElementById("tableBody");    // template literal
    let uiList = `
    <tr>                       
    <td>${san.name}</td>                         
    <td>${san.email}</td>
    <td>${san.aadhar}</td>
    <td>${san.type}</td>
    </tr>
    `
    tableBody.innerHTML+=uiList
}

Display.prototype.show = function(type,displayMessage){
    let message = document.getElementById('showmessage')
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
    ${displayMessage}
</div>`

setTimeout(function(){
    message.innerHTML = '';
},3000)

}

// main function
let sanForm = document.getElementById("registrationform")
sanForm.addEventListener('submit',sanFormSubmit)

function sanFormSubmit(e){
    console.log("Form is getting submitted")
    let name = document.getElementById('name').value
    let email = document.getElementById('email').value
    let aadhar = document.getElementById('aadhar').value
    let male = document.getElementById('male')
    let female = document.getElementById('female')

    let gender = male.checked?male.value : female.checked?female.value:"";
    e.preventDefault()

    let data = new San(name,email,aadhar,gender);
    console.log(data)
    let display = new Display();

    if(display.validate(data))
    { 
        display.add(data);
        display.clear();
        display.show('success','Registration Completed')
    }
    else{
        display.show('danger','Registration is failed please fill out the form properly...')
        display.clear();
    }

}

function Display(){

}

