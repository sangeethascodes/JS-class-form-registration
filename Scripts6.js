class San{
    constructor(name,email,aadhar,type){
        this.name = name;
        this.email = email;
        this.aadhar = aadhar;
        this.type = type;
    }
    
}


class Display{
    add(san){
        let tableBody;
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

    clear(){
    let sanForm = document.getElementById('registrationform');
    sanForm.reset();
}

validate(san){
    if(san.name.length<2 || san.email.length<5 || san.aadhar.length<12){
        return false
    }
    else{
        return true
    }
}

show(type,displayMessage){
    let message = document.getElementById('showmessage')
    message.innerHTML = `<div class="alert alert-${type}" role="alert">
    ${displayMessage}
</div>`;
    
    setTimeout(function() {
        message.innerHTML = '';
    }, 3000)

}

}



        // clear form
Display.prototype.clear = function(){
    let sanForm = document.getElementById('registrationform');
    sanForm.reset();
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
    

// search functionality

let searchForm = document.querySelector('form[role="search"]');
searchForm.addEventListener('submit',function(e){
    e.preventDefault();
    let searchInput = searchForm.querySelector('input[type = "search"]').value.toLowerCase();
    let tableRows = document.querySelectorAll("#tableBody tr");

    tableRows.forEach(row =>{
        let rowText = row.innerText.toLowerCase();
        if(rowText.includes(searchInput)){
            row.style.display = "";
        }else{
            row.style.display = 'none';
            e.preventDefault();
        }
    })
})