function highlightKeywords() {
  const listItems = document.querySelectorAll("#seoList li");
  listItems.forEach(item => {
    item.style.backgroundColor = "#fdd835";
    item.style.fontWeight = "bold";
  });
}

function loadMoreServices() {
  const newItems = [
    "Key Cutting & Duplication",
    "Vehicle Lock Assistance",
    "Safe Installation & Cracking"
  ];

  const list = document.getElementById("seoList");
  newItems.forEach(service => {
    const li = document.createElement("li");
    li.textContent = service;
    li.title = "New service added dynamically";
    list.appendChild(li);
  });
}