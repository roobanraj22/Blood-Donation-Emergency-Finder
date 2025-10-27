let donors = [];

// Register a new donor
function registerDonor() {
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const blood = document.getElementById('blood').value;
  const location = document.getElementById('location').value;

  if (!name || !phone || !blood || !location) {
    alert("Please fill all the fields!");
    return;
  }

  const donor = { name, phone, blood, location };
  donors.push(donor);

  localStorage.setItem("donors", JSON.stringify(donors));

  alert("Donor Registered Successfully!");
  
  document.getElementById('name').value = '';
  document.getElementById('phone').value = '';
  document.getElementById('blood').value = '';
  document.getElementById('location').value = '';
}

// Search donors by blood group
function findDonor() {
  const searchBlood = document.getElementById('searchBlood').value;
  const donorList = document.getElementById('donorList');
  donorList.innerHTML = '';

  donors = JSON.parse(localStorage.getItem("donors")) || [];

  const results = donors.filter(d => d.blood === searchBlood);

  if (results.length === 0) {
    donorList.innerHTML = "<p>No donors found for this blood group.</p>";
    return;
  }

  results.forEach(d => {
    const div = document.createElement('div');
    div.classList.add('donor-card');
    div.innerHTML = `
      <strong>${d.name}</strong><br>
      Blood Group: ${d.blood}<br>
      Location: ${d.location}<br>
      Contact: <a href="tel:${d.phone}">${d.phone}</a>
    `;
    donorList.appendChild(div);
  });
}

// Load donors on page load
window.onload = () => {
  donors = JSON.parse(localStorage.getItem("donors")) || [];
};
