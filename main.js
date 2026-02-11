const form = document.querySelector('#form');
const eventCards = document.querySelector('.cards');

const eventTitle = document.querySelector('#eventTitle');
const eventDate = document.querySelector('#eventDate');
const category = document.querySelector('#category');
const description = document.querySelector('#description');

const clearBtn = document.querySelector('#clearBtn');
const sampleBtn = document.querySelector('#sampleBtn');

form.addEventListener('submit', function (event) {
    event.preventDefault();

    const title = eventTitle.value.trim();
    const date = eventDate.value;
    const cat = category.value;
    const desc = description.value.trim();

    if (!title || !date || !desc) {
        alert("Please fill all fields!");
        return;
    }

    createCard(title, date, cat, desc);
    form.reset();
});

function createCard(title, date, cat, desc) {

    const card = document.createElement('div');
    card.classList.add('card');

    card.innerHTML = `
        <h2>${title}</h2>
        <p>${date}</p>
        <button>${cat}</button>
        <p>${desc}</p>
        <div class="deleteCard">x</div>
    `;

    card.querySelector('.deleteCard').addEventListener('click', function() {
        card.remove();
    });

    eventCards.appendChild(card);
}

// Clear All
clearBtn.addEventListener('click', function() {
    eventCards.innerHTML = "";
});

// Add Sample Events
sampleBtn.addEventListener('click', function() {
    createCard("Tech Conference", "2026-03-15", "Conference", "Big annual tech event.");
    createCard("React Workshop", "2026-04-05", "Workshop", "Hands-on React training.");
    createCard("Startup Meetup", "2026-05-10", "Meetup", "Networking with founders.");
});

// DOM Key Display
document.addEventListener('keydown', (event)=>{
    document.querySelector('.key').innerText = event.key;
});
