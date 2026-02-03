const cards = document.querySelector(".cards");

let API = "https://randomuser.me/api/?results=30";

fetch(API)
  .then((res) => res.json())
  .then((data) => {
    let persons = data.results;
    persons = persons.sort((a, b)=> a.dob.age - b.dob.age)
    console.log(persons);

    persons.forEach((item) => {
      const card = document.createElement("div");
      card.classList.add("card");
      const img = document.createElement("img");
      const name = document.createElement("h2");
      const age = document.createElement("h3");
      const email = document.createElement("h3");

      img.src = item.picture.large;
      name.textContent = `${item.name.title} ${item.name.first} ${item.name.last}`;
      age.textContent = `Age: ${item.dob.age}`;
      email.textContent = item.email;

      card.append(img, name, age, email);
      cards.append(card);
    });
  });

