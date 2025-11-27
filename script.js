const data = {
  announcements: [
    {
      title: "Quarter 2 Parent-Teacher Conference",
      content:
        "Parents are invited to meet teachers on December 15 at 3:00 PM in the covered court.",
      date: "Dec 15, 2025",
      type: "general",
      pinned: true
    },
    {
      title: "Campus Clean-Up Drive",
      content: "Grade 10 students are scheduled for the clean-up drive on December 10.",
      date: "Dec 10, 2025",
      type: "urgent",
      pinned: false
    }
  ],
  news: [
    {
      title: "Robotics Team Wins Regional Meet",
      content: "The SENHS robotics team placed first at the 2025 Regional STEAM Cup.",
      date: "Nov 20, 2025",
      category: "Achievements"
    },
    {
      title: "Library Receives 200 New Books",
      content: "A new collection of reference materials is now available for students.",
      date: "Nov 2, 2025",
      category: "Campus Life"
    }
  ],
  events: [
    {
      title: "Science Fair 2025",
      date: "Dec 5, 2025",
      time: "8:00 AM",
      location: "Main Gym",
      description: "Final judging and exhibit of student research outputs."
    },
    {
      title: "Holiday Program",
      date: "Dec 20, 2025",
      time: "2:00 PM",
      location: "Auditorium",
      description: "Presentation numbers from all grade levels."
    }
  ],
  staff: [
    {
      name: "Teacher Name One",
      role: "Department Head",
      department: "Subject Department",
      email: "teacher1@sanjacinto.edu.ph"
    },
    {
      name: "Teacher Name Two",
      role: "Class Adviser",
      department: "Grade Level",
      email: "teacher2@sanjacinto.edu.ph"
    },
    {
      name: "Teacher Name Three",
      role: "Support Staff",
      department: "Office/Unit",
      email: "teacher3@sanjacinto.edu.ph"
    }
  ],
  downloads: [
    {
      name: "Request for Good Moral Certificate",
      description: "Fill out this form for certification requests.",
      url: "https://example.com/forms/good-moral.pdf",
      category: "Forms"
    },
    {
      name: "Updated Academic Calendar",
      description: "Calendar for SY 2025-2026.",
      url: "https://example.com/forms/sy2025-calendar.pdf",
      category: "Schedules"
    }
  ]
};

function createBadge(label, scheme = "primary") {
  const span = document.createElement("span");
  span.className = `badge ${scheme}`;
  span.textContent = label;
  return span;
}

function renderAnnouncements() {
  const container = document.querySelector("#announcements .list");
  data.announcements.forEach((item) => {
    const card = document.createElement("div");
    card.className = "list-item";

    const header = document.createElement("div");
    header.style.display = "flex";
    header.style.gap = "0.5rem";
    header.style.flexWrap = "wrap";
    header.appendChild(createBadge(item.type, item.type === "urgent" ? "accent" : "primary"));
    if (item.pinned) header.appendChild(createBadge("Pinned", "muted"));
    header.appendChild(createBadge(item.date, "muted"));

    const title = document.createElement("h3");
    title.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.content;

    card.append(header, title, content);
    container.appendChild(card);
  });
}

function renderNews() {
  const container = document.querySelector("#news .list");
  data.news.forEach((item) => {
    const card = document.createElement("div");
    card.className = "list-item";

    const meta = document.createElement("p");
    meta.style.fontSize = "0.85rem";
    meta.style.color = "#475569";
    meta.textContent = `${item.category} · ${item.date}`;

    const title = document.createElement("h3");
    title.textContent = item.title;

    const content = document.createElement("p");
    content.textContent = item.content;

    card.append(meta, title, content);
    container.appendChild(card);
  });
}

function renderEvents() {
  const container = document.querySelector("#events .list");
  data.events.forEach((event) => {
    const card = document.createElement("div");
    card.className = "list-item";

    const title = document.createElement("h3");
    title.textContent = event.title;

    const meta = document.createElement("p");
    meta.style.fontSize = "0.9rem";
    meta.style.color = "#475569";
    meta.textContent = `${event.date} · ${event.time} · ${event.location}`;

    const desc = document.createElement("p");
    desc.textContent = event.description;

    card.append(title, meta, desc);
    container.appendChild(card);
  });
}

function renderDirectory() {
  const container = document.querySelector("#directory .grid");
  data.staff.forEach((staff) => {
    const card = document.createElement("div");
    card.className = "card";
    const name = document.createElement("h3");
    name.textContent = staff.name;
    const role = document.createElement("p");
    role.style.margin = "0.25rem 0";
    role.textContent = `${staff.role} · ${staff.department}`;
    const email = document.createElement("a");
    email.href = `mailto:${staff.email}`;
    email.textContent = staff.email;
    email.style.color = "var(--primary)";
    email.style.fontWeight = "600";
    card.append(name, role, email);
    container.appendChild(card);
  });
}

function renderDownloads() {
  const container = document.querySelector("#downloads .downloads");
  const groups = data.downloads.reduce((acc, file) => {
    acc[file.category] = acc[file.category] ? [...acc[file.category], file] : [file];
    return acc;
  }, {});

  Object.entries(groups).forEach(([category, files]) => {
    const card = document.createElement("div");
    card.className = "card";
    const title = document.createElement("h3");
    title.textContent = category;
    card.appendChild(title);

    files.forEach((file) => {
      const item = document.createElement("div");
      item.style.marginBottom = "1rem";

      const name = document.createElement("p");
      name.style.fontWeight = "600";
      name.textContent = file.name;

      const desc = document.createElement("p");
      desc.style.margin = "0.25rem 0 0.5rem";
      desc.textContent = file.description;

      const link = document.createElement("a");
      link.href = file.url;
      link.target = "_blank";
      link.rel = "noreferrer";
      link.textContent = "Download";

      item.append(name, desc, link);
      card.appendChild(item);
    });

    container.appendChild(card);
  });
}

function init() {
  renderAnnouncements();
  renderNews();
  renderEvents();
  renderDirectory();
  renderDownloads();
}

document.addEventListener("DOMContentLoaded", init);

