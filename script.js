const selectInputLang = document.getElementById("selectInputLang");
const selectOutputLang = document.getElementById("selectOutputLang");
const inputText = document.getElementById("inputText");
const outputText = document.getElementById("outputText");
const inputChar = document.getElementById("inputChar");

const APIUrl = "https://translate-plus.p.rapidapi.com/",
  APIKey = "cc4f306892msh1974be49b9b49c6p10f60ejsn8f70b72dc066",
  APIHost = "translate-plus.p.rapidapi.com",
  headers = {
    "content-type": "application/json",
    "X-RapidAPI-Key": APIKey,
    "X-RapidAPI-Host": APIHost,
  };

getAllLanguageList();
function getAllLanguageList() {
  const options = {
    method: "GET",
    headers: headers,
  };

  try {
    fetch(APIUrl, options)
      .then((response) => response.json())
      .then((data) => {
        Object.entries(data.supported_languages).forEach(([key, value]) => {
          let option1 = document.createElement("option");
          option1.value = value;
          option1.text = key;
          selectInputLang.append(option1);

          if (value != "auto") {
            let option2 = document.createElement("option");
            option2.value = value;
            option2.text = key;
            selectOutputLang.append(option2);
          }
        });
      });
  } catch (error) {
    console.log(error);
  }
}

inputText.addEventListener("keyup", (e) => {
  if (e.target.value.length > 5000) {
    inputText.value = inputText.value.slice(0, 5000);
  }
  inputChar.innerText = e.target.value.length;
});

inputText.addEventListener("blur", (e) => {
  if (e.target.value.length > 0 && e.target.value != "") {
    const options = {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        text: e.target.value,
      }),
    };
    try {
      fetch(APIUrl+"language_detect", options)
        .then((response) => response.json())
        .then((data) => {
            selectInputLang.value = data.language_detection.language;
        });
    } catch (error) {
      console.log(error);
    }
  }
});


function translateText(){
    const options = {
      method: "POST",
      headers: headers,
      body: JSON.stringify({
        text : inputText.value,
        source : selectInputLang.value,
        target : selectOutputLang.value  
      }),
    };
    try {
      fetch(APIUrl+"translate", options)
        .then((response) => response.json())
        .then((data) => {
            outputText.value =  data.translations.translation;
        });
    } catch (error) {
      console.log(error);
    }
}

function swapLanguage(element){
    let currentText = inputText.value;
    let swapText = outputText.value;

    let currentLang = selectInputLang.value;
    let swapLang = selectOutputLang.value;

    inputText.value = swapText;
    outputText.value = currentText;

    selectInputLang.value = swapLang;
    selectOutputLang.value = currentLang;

    element.classList.toggle("rotateIcon");
}

function copyLanguage(Id){
    let copyText = Id.value;
    navigator.clipboard.writeText(copyText);
    alert("Text Copied");
}