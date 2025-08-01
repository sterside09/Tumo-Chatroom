let socket;
let inputElement;
let chatWindow;
let myId;

let serverURL = "http://10.20.8.226:3000";

document.addEventListener("DOMContentLoaded", function () {
    socket = io(serverURL);
    chatWindow = document.getElementById("p");
    inputElement = document.getElementById("messageInput");

    socket.on("message", function (data) {
        addMessage(data);
    });

    socket.on("connect_error", function () {
        chatWindow.innerHTML = "Connection Error. Maybe the server is not running";
    });

    socket.on("clientId", function (id) {
        console.log("Client ID:", id);
        myId = id;
    });

});

function addMessage(message) {
    let messageDiv = document.createElement("div");
    let userNameP = document.createElement("p");
    let messageTextP = document.createElement("p");
    let timestampP = document.createElement("p");

    userNameP.innerHTML = message.username; 
    userNameP.classList.add("usernameInput");

    messageTextP.innerHTML = message.text;
    messageTextP.classList.add("messageText");

    timestampP.innerHTML = message.timestamp; 
    timestampP.classList.add("timestamp");

    if(myId == message.senderId) {
        messageDiv.classList.add("myMessage");
    }else {
        messageDiv.classList.add("otherMessage");
    }

    messageDiv.appendChild(userNameP);
    messageDiv.appendChild(messageTextP);
    messageDiv.appendChild(timestampP);


    chatWindow.appendChild(messageDiv);
    chatWindow.scrollTop = chatWindow.scrollHeight; 
}
function sendMessage() {
    let m = messageInput.value
    let username = document.getElementById("usernameInput");
    let messageObj = {
        text: m,
        username: username.value
    };

    socket.emit("clientMessage", messageObj);
    inputElement.value = "";
}
