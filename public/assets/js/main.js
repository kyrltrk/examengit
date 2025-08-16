document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('toggleTheme');

  toggleBtn.addEventListener('click',() => {
    document.body.classList.toggle('dark-mode');
  });
}); 

document.addEventListener("DOMContentLoaded", () => {
  let translateButton = document.querySelector("#translateButton");
  translateButton.addEventListener("click", async () => {
    let inputText = document.querySelector("#inputText");

    //obtener el valor que se desea traducir
    const texto = document.querySelector("#inputText").value.trim();

    //lenguaje de destino
    const targetLang = document.querySelector("#targetLang").value;

    if (!texto) return false;

    //meter el mensaje del usuario en la caja de mensajes
    const userMessage = document.createElement("div");
    userMessage.className = "chat-message chat-message-user";
    userMessage.textContent = texto;

    const messageContainer = document.querySelector(".chat-messages");
    messageContainer.appendChild(userMessage);
    messageContainer.scrollTop = messageContainer.scrollHeight;

    //obtener la peticion ajax al backend
    try{
      const response = await fetch("/api/traducir", {
        method: "POST",
        headers: { "Content-Type": "application/json"},
        body: JSON.stringify({
          texto,
          targetLang,
        }),
      });
    
    const data = await response.json();

    //agregar el mensaje de la ia al chat
    const botMessage = document.createElement("div");
    botMessage.className = "chat-message chat-message-bot";
    botMessage.textContent = data.translatedText;

    messageContainer.appendChild(botMessage);
    messageContainer.scrollTop = messageContainer.scrollHeight;
    }catch(error) {
      console.loc("Error: ", error);
    }

    //Limpiar el input
    inputText.value = "";
  });
});