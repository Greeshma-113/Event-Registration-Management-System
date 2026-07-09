const url = "http://127.0.0.1:8000/participants/";

function registerParticipant(){

    let participant={

        participant_id:Number(document.getElementById("participant_id").value),

        full_name:document.getElementById("full_name").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        college:document.getElementById("college").value,

        event_name:document.getElementById("event_name").value,

        registration_fee:Number(document.getElementById("registration_fee").value)

    };

    fetch(url+"add/",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(participant)

    })

    .then(res=>res.json())

    .then(data=>{

        alert(data.message);

        clearForm();

        getParticipants();

    });

}

function getParticipants(){

    fetch(url)

    .then(res=>res.json())

    .then(data=>{

        let table="";

        data.forEach(participant=>{

            table+=`

            <tr>

                <td>${participant.participant_id}</td>

                <td>${participant.full_name}</td>

                <td>${participant.email}</td>

                <td>${participant.phone}</td>

                <td>${participant.college}</td>

                <td>${participant.event_name}</td>

                <td>₹${participant.registration_fee}</td>

                <td>

                    <button class="update"

                    onclick="updateParticipant(${participant.participant_id})">

                    Update

                    </button>

                    <button class="delete"

                    onclick="deleteParticipant(${participant.participant_id})">

                    Delete

                    </button>

                </td>

            </tr>

            `;

        });

        document.getElementById("participantsTable").innerHTML=table;

    });

}

function updateParticipant(id){

    let participant={

        full_name:prompt("Enter Full Name"),

        email:prompt("Enter Email"),

        phone:prompt("Enter Phone"),

        college:prompt("Enter College"),

        event_name:prompt("Enter Event Name"),

        registration_fee:Number(prompt("Enter Registration Fee"))

    };

    fetch(url+"update/"+id+"/",{

        method:"PUT",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify(participant)

    })

    .then(res=>res.json())

    .then(data=>{

        alert(data.message);

        getParticipants();

    });

}

function deleteParticipant(id){

    if(confirm("Delete Participant?")){

        fetch(url+"delete/"+id+"/",{

            method:"DELETE"

        })

        .then(res=>res.json())

        .then(data=>{

            alert(data.message);

            getParticipants();

        });

    }

}

function clearForm(){

    document.getElementById("participant_id").value="";

    document.getElementById("full_name").value="";

    document.getElementById("email").value="";

    document.getElementById("phone").value="";

    document.getElementById("college").value="";

    document.getElementById("event_name").value="";

    document.getElementById("registration_fee").value="";

}