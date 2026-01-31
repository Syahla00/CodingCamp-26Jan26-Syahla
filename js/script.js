// Welcome message
const userName = prompt("Masukkan Nama Anda:");
if (userName) {
  document.getElementById("welcome-text").innerText = `Hi ${userName}, Welcome To Website`;
}

// Form Validation & Output
document.getElementById("messageForm")?.addEventListener("submit", function(e) {
  e.preventDefault();

  const name = document.getElementById("name").value;
  const date = document.getElementById("date").value;
  const gender = document.querySelector("input[name='gender']:checked").value;
  const message = document.getElementById("message").value;

  document.getElementById("result").innerHTML = `
    <p><strong>Current Time:</strong> ${new Date()}</p>
    <p><strong>Nama:</strong> ${name}</p>
    <p><strong>Tanggal Lahir:</strong> ${dob}</p>
    <p><strong>Jenis Kelamin:</strong> ${gender}</p>
    <p><strong>Pesan:</strong> ${message}</p>
  `;
});
