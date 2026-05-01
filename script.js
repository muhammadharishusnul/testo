const data = [
  {
    name: "Gudeg Yu Djum",
    desc: "Gudeg legendaris khas Jogja",
    img: "https://source.unsplash.com/400x300/?gudeg"
  },
  {
    name: "Angkringan Kopi Joss",
    desc: "Angkringan terkenal dengan kopi arang",
    img: "https://source.unsplash.com/400x300/?street-food"
  },
  {
    name: "Cafe Brick",
    desc: "Cafe estetik ala Eropa",
    img: "https://source.unsplash.com/400x300/?cafe"
  }
];

const list = document.getElementById("list");

function render(items) {
  list.innerHTML = "";
  items.forEach(item => {
    list.innerHTML += `
      <div class="card">
        <img src="${item.img}">
        <h3>${item.name}</h3>
        <p>${item.desc}</p>
      </div>
    `;
  });
}

render(data);

document.getElementById("search").addEventListener("input", (e) => {
  const value = e.target.value.toLowerCase();
  const filtered = data.filter(item =>
    item.name.toLowerCase().includes(value)
  );
  render(filtered);
});