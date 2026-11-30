// GET Ul
let cardList = document.querySelector("ul");


// GET Select
const countrySelect = document.getElementById("countrySelect");

// GET DATE
let spanDate = document.querySelector(".date");

const today = new Date();
const year = today.getFullYear();
const month =
  today.getMonth() + 1 < 10 ? `0${today.getMonth() + 1}` : today.getMonth() + 1;
const day = today.getDate() < 10 ? `0${today.getDate()}` : today.getDate();

let date = `${day}-${month}-${year}`;
console.log(spanDate)
spanDate.innerHTML = `${date}`;

window.addEventListener("DOMContentLoaded", () => {
  let initialOption = countrySelect.options[countrySelect.selectedIndex];

  let city = initialOption.value;
  let country = initialOption.text;
  let method = initialOption.dataset.method;

  getPrayerTimes(date,country,city, method);
});

countrySelect.addEventListener("change", (e) => {
  let selectedOption = countrySelect.options[countrySelect.selectedIndex];

  let iso = selectedOption.value;
  let text = selectedOption.text;
  let method = selectedOption.dataset.method;

  getPrayerTimes(date, text, iso, method);
});

function getPrayerTimes(date, text, iso, method) {
  fetch(
    `https://api.aladhan.com/v1/timingsByCity/${date}?city=${text}&country=${iso}&method=${method}`,
  )
    .then((response) => response.json())
    .then((result) => {
      cardList.innerHTML = " ";
      console.log(result);
      console.log("أوقات الصلاة:", result.data.timings);
      const keysArray = Object.keys(result.data.timings);
      for (let i = 0; i < 5; i++) {
        let li = document.createElement("li");

        let card = document.createElement("card");
        card.className = "card";
        li.append(card);

        let cardNum = document.createElement("span");
        cardNum.className = "number";
        let number = document.createTextNode(i + 1);
        cardNum.append(number);

        card.appendChild(cardNum);

        let cardTitle = document.createElement("h1");
        let title = document.createTextNode(keysArray[i]);
        cardTitle.append(title);

        card.append(cardTitle);

        let cardTime = document.createElement("span");
        cardTime.className = "time";
        let time = document.createTextNode(result.data.timings[keysArray[i]]);
        cardTime.append(time);

        card.append(cardTime);

        cardList.append(li);
      }
    })
    .catch((error) => {
      console.error("حدث خطأ أثناء جلب البيانات:", error);
    });
}
