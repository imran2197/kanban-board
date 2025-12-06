let addBtn = document.querySelector(".add-btn");
let removeBtn = document.querySelector(".remove-btn");
let textArea = document.querySelector(".textArea-cont");
let priorityColorNodeList = document.querySelectorAll(".priority-color");
let mainContainer = document.querySelector(".main-cont");
let modalContainer = document.querySelector(".modal-cont");
let toolBoxColorContainer = document.querySelector(".toolbox-priority-cont");

let addFlag = false;
let deleteFlag = false;
let selectedTicketColor = "black";
const colorsArray = ["lightpink", "lightgreen", "lightblue", "black"];
const lockIcon = "fa-lock";
const lockOpenIcon = "fa-lock-open";
const tickets = JSON.parse(localStorage.getItem("tickets")) || [];

init();

addBtn.addEventListener("click", function () {
  addFlag = !addFlag;

  if (addFlag == true) {
    modalContainer.style.display = "flex";
  } else {
    modalContainer.style.display = "none";
  }
});

removeBtn.addEventListener("click", () => {
  console.log(tickets);
  deleteFlag = !deleteFlag;
  if (!deleteFlag) {
    removeBtn.style.color = "white";
  } else {
    alert("Delete is activated");
    removeBtn.style.color = "red";
  }
});

textArea.addEventListener("keydown", (e) => {
  console.log(e.key);
  if (e.key == "Shift") {
    const ticketId = crypto.randomUUID().split("-")[0];
    createTicket(selectedTicketColor, ticketId, textArea.value);
    tickets.push({
      ticketColor: selectedTicketColor,
      ticketId,
      ticketTask: textArea.value,
    });
    modalContainer.style.display = "none";
    textArea.value = "";
    addFlag = false;
    updateLocalStorage();
  }
});

toolBoxColorContainer.addEventListener("click", (e) => {
  console.log(e.target);
  const color = e.target.classList[0];
  const ticketNodeList = document.querySelectorAll(".ticket-cont");
  ticketNodeList.forEach((ticket) => {
    const ticketColor = ticket.querySelector(".ticket-color").classList[1];
    if (ticketColor == color) {
      ticket.style.display = "block";
    } else {
      ticket.style.display = "none";
    }
  });
});

toolBoxColorContainer.addEventListener("dblclick", (e) => {
  const color = e.target.classList[0];
  const ticketNodeList = document.querySelectorAll(".ticket-cont");
  ticketNodeList.forEach((ticket) => {
    const ticketColor = ticket.querySelector(".ticket-color").classList[1];
    ticket.style.display = "block";
  });
});

priorityColorNodeList.forEach((list) => {
  list.addEventListener("click", () => {
    priorityColorNodeList.forEach((element) => {
      element.classList.remove("active");
    });
    list.classList.add("active");
    selectedTicketColor = list.classList[0];
    console.log(selectedTicketColor);
  });
});
function init() {
  tickets.forEach((ticket) => {
    console.log(ticket);
    createTicket(ticket.ticketColor, ticket.ticketId, ticket.ticketTask);
  });
}

function createTicket(ticketColor, id, ticketTask) {
  const newTicket = document.createElement("div");
  newTicket.setAttribute("class", "ticket-cont");
  newTicket.innerHTML = `
    <div class="ticket-color ${ticketColor}"></div>
    <div class="ticket-id">${id}</div>
    <div class="task-area">${ticketTask}</div>
    <div class="ticket-lock">
    <i class="fa-solid fa-lock"></i>
    </div>
`;
  mainContainer.appendChild(newTicket);
  handleTicketColorChange(newTicket);
  handleUnlock(newTicket);
  handleRemove(newTicket);
}

function handleRemove(ticket) {
  const ticketId = ticket.querySelector(".ticket-id");
  ticket.addEventListener("click", () => {
    if (deleteFlag) {
      ticket.remove();
      const ticketIdx = findTicketIndex(ticketId.innerText);
      tickets.splice(ticketIdx, 1);
      updateLocalStorage();
    }
  });
}

function handleTicketColorChange(ticket) {
  const ticketColor = ticket.querySelector(".ticket-color");
  const ticketId = ticket.querySelector(".ticket-id");
  ticketColor.addEventListener("click", (e) => {
    console.log(e.target);
    const color = e.target.classList[1];
    const currColorIdx = findColorIdx(color);
    e.target.classList.remove(color);
    e.target.classList.add(
      colorsArray[(currColorIdx + 1) % colorsArray.length]
    );
    const ticketIdx = findTicketIndex(ticketId.innerText);
    tickets[ticketIdx].ticketColor =
      colorsArray[(currColorIdx + 1) % colorsArray.length];
    updateLocalStorage();
    console.log(ticketIdx, tickets);
  });
}

function handleUnlock(ticket) {
  const ticketIcon = ticket.querySelector(".ticket-lock i");
  const ticketArea = ticket.querySelector(".task-area");
  const ticketId = ticket.querySelector(".ticket-id");
  ticketIcon.addEventListener("click", () => {
    console.log(ticketIcon);
    if (ticketIcon.classList.contains(lockIcon)) {
      ticketIcon.classList.remove(lockIcon);
      ticketIcon.classList.add(lockOpenIcon);
      ticketArea.setAttribute("contenteditable", true);
    } else {
      ticketIcon.classList.remove(lockOpenIcon);
      ticketIcon.classList.add(lockIcon);
      ticketArea.removeAttribute("contenteditable");
      const ticketIdx = findTicketIndex(ticketId.innerText);
      tickets[ticketIdx].ticketTask = ticketArea.innerText;
      updateLocalStorage();
    }
  });
}

function findTicketIndex(ticketId) {
  return tickets.findIndex((item) => item.ticketId == ticketId);
}

function findColorIdx(color) {
  return colorsArray.findIndex((item) => item == color);
}

function updateLocalStorage() {
  localStorage.setItem("tickets", JSON.stringify(tickets));
}
