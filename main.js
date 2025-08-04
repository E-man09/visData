function showRandomPerson() {
  const people = peopleArray.results;
  const randomPerson = people[Math.floor(Math.random() * people.length)];

  const name = `${randomPerson.name.first} ${randomPerson.name.last}`;
  const gender = randomPerson.gender;
  const country = randomPerson.location.country;
  const age = randomPerson.dob.age;
  const imageUrl = randomPerson.picture.large;

  document.getElementById("name").textContent = name;
  document.getElementById("gender").textContent = gender;
  document.getElementById("country").textContent = country;
  document.getElementById("age").textContent = age;
  document.getElementById("personImage").src = imageUrl;
  document.getElementById("summaryText").textContent = `Hi! My name is ${name}, I am a ${gender}, I live in ${country}, and I am ${age}.`;
}

// Initial display on load
window.onload = showRandomPerson;
