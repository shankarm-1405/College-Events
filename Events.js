const events = [
  { title: "Football Tournament", date: "2026-02-01", category: "Sports", description: "Inter-college football match." },
  { title: "AI Workshop", date: "2026-02-02", category: "Workshop", description: "Hands-on AI workshop." },
  { title: "Cybersecurity Guest Lecture", date: "2026-02-03", category: "Guest Lecture", description: "Industry expert session." },
  { title: "Basketball Finals", date: "2026-02-05", category: "Sports", description: "Final basketball match." },
  { title: "Web Development Bootcamp", date: "2026-02-06", category: "Workshop", description: "Frontend + Backend basics." },
  { title: "Motivational Talk", date: "2026-02-07", category: "Guest Lecture", description: "Career guidance." }
];

const eventsPerPage = 5;
let currentPage = 1;
let filteredEvents = [...events];

const container = document.getElementById("eventsContainer");
const pageInfo = document.getElementById("pageInfo");

function displayEvents() {
  container.innerHTML = "";

  const start = (currentPage - 1) * eventsPerPage;
  const end = start + eventsPerPage;

  filteredEvents.slice(start, end).forEach(event => {
    const card = document.createElement("div");
    card.className = "event-card";
    card.innerHTML = `
      <h3>${event.title}</h3>
      <p><b>Date:</b> ${event.date}</p>
      <p>${event.description}</p>
      <button>View Details</button>
    `;
    container.appendChild(card);
  });

  pageInfo.textContent =
    `Page ${currentPage} of ${Math.ceil(filteredEvents.length / eventsPerPage)}`;

  document.getElementById("prevBtn").disabled = currentPage === 1;
  document.getElementById("nextBtn").disabled =
    currentPage === Math.ceil(filteredEvents.length / eventsPerPage);
}

function filterEvents() {
  const search = document.getElementById("searchInput").value.toLowerCase();
  const category = document.getElementById("categoryFilter").value;
  const dateFilter = document.getElementById("dateFilter").value;
  const today = new Date();

  filteredEvents = events.filter(event => {
    const eventDate = new Date(event.date);

    const matchSearch =
      event.title.toLowerCase().includes(search) ||
      event.date.includes(search);

    const matchCategory =
      category === "All" || event.category === category;

    let matchDate = true;
    if (dateFilter === "today") {
      matchDate = eventDate.toDateString() === today.toDateString();
    } else if (dateFilter === "week") {
      const weekEnd = new Date();
      weekEnd.setDate(today.getDate() + 7);
      matchDate = eventDate >= today && eventDate <= weekEnd;
    }

    return matchSearch && matchCategory && matchDate;
  });

  currentPage = 1;
  displayEvents();
}

document.getElementById("searchInput").addEventListener("input", filterEvents);
document.getElementById("categoryFilter").addEventListener("change", filterEvents);
document.getElementById("dateFilter").addEventListener("change", filterEvents);

document.getElementById("prevBtn").onclick = () => {
  currentPage--;
  displayEvents();
};

document.getElementById("nextBtn").onclick = () => {
  currentPage++;
  displayEvents();
};

displayEvents();
