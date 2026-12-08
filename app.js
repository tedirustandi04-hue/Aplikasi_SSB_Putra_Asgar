const demoPlayers = [
  {name:"Arkhan Mahesa", group:"KU-9", position:"Bek", status:"Aktif"},
  {name:"Pemain Contoh 02", group:"KU-10", position:"Gelandang", status:"Aktif"},
  {name:"Pemain Contoh 03", group:"KU-12", position:"Penyerang", status:"Aktif"},
  {name:"Pemain Contoh 04", group:"KU-14", position:"Kiper", status:"Aktif"}
];

const rows = document.getElementById("playerRows");
rows.innerHTML = demoPlayers.map(player => `
  <tr>
    <td class="player-name">${player.name}</td>
    <td>${player.group}</td>
    <td>${player.position}</td>
    <td class="status">● ${player.status}</td>
  </tr>
`).join("");

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("sidebar").classList.toggle("open");
});

document.querySelectorAll("nav a").forEach(link => {
  link.addEventListener("click", () => {
    document.querySelectorAll("nav a").forEach(item => item.classList.remove("active"));
    link.classList.add("active");
    const label = link.querySelector("span")?.textContent || "Dashboard";
    document.getElementById("pageTitle").textContent = label;
    document.getElementById("sidebar").classList.remove("open");
  });
});
