// Toggle Chat Function
function toggleChat() {
    const chatWindow = document.getElementById('chatWindow');
    
    // Check if the window is currently hidden or has no style set
    if (chatWindow.style.display === 'none' || chatWindow.style.display === '') {
        chatWindow.style.display = 'flex'; // Show the window
    } else {
        chatWindow.style.display = 'none'; // Hide the window
    }
}
// The URL defined in your Java Controller
const CLUBS_API_URL = "http://localhost:8080/api/clubs";

async function loadClubs() {
    try {
        // 1. Call the Java Backend
        const response = await fetch(CLUBS_API_URL);
        
        // 2. Convert the Java response to JSON
        const clubs = await response.json();
        
        // 3. Log data to console to verify connection
        console.log("Clubs received from Java:", clubs);

        // 4. Update your HTML (Example logic)
        const clubsContainer = document.getElementById("clubs-container");
        clubsContainer.innerHTML = ""; // Clear loading text

        clubs.forEach(club => {
            // Create a card for each club
            const card = `
                <div class="club-card">
                    <h3>${club.name}</h3>
                    <span class="badge">${club.category}</span>
                    <p>${club.description}</p>
                    <button>Join</button>
                </div>
            `;
            clubsContainer.innerHTML += card;
        });

    } catch (error) {
        console.error("Error connecting to Java Backend:", error);
    }
}

// Run this when page loads
window.onload = loadClubs;
const CHAT_API_URL = "http://localhost:8080/api/chat";

async function sendMessageToMitra() {
    // 1. Get text from the input box
    const userMessage = document.getElementById("chat-input").value;
    
    // 2. Prepare the data package
    const dataToSend = { 
        message: userMessage 
    };

    try {
        // 3. Send POST request to Java
        const response = await fetch(CHAT_API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(dataToSend) // Convert JS object to text
        });

        // 4. Get the answer from Java
        const result = await response.json();
        
        // 5. Show the AI response in the chat window
        console.log("Mitra AI says:", result.response);
        displayMessage("Mitra AI", result.response);

    } catch (error) {
        console.error("Mitra AI is offline:", error);
    }
}