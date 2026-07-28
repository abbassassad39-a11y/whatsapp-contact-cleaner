var input = document.getElementById("input");
var output = document.getElementById("output");
var cleanBtn = document.getElementById("cleanBtn");
var copyBtn = document.getElementById("copyBtn");
var statusBox = document.getElementById("status");
var resultBox = document.getElementById("resultBox");

var ignoredWords = [
  "0",
  "other",
  "friend",
  "friends",
  "parent",
  "parents",
  "work",
  "mobile",
  "home",
  "office"
];

function isIgnoredLine(line){

  var lower = line.toLowerCase().trim();

  return ignoredWords.indexOf(lower) !== -1;

}

function getIndianNumber(line){

  var digits = line.replace(/[^0-9]/g, "");

  if(
    digits.length === 12 &&
    digits.substring(0,2) === "91"
  ){
    digits = digits.substring(2);
  }

  if(
    digits.length === 10 &&
    digits.charAt(0) >= "6" &&
    digits.charAt(0) <= "9"
  ){
    return digits;
  }

  return null;

}

cleanBtn.onclick = function(){

  var text = input.value.trim();

  if(text === ""){
    alert("Pehle contacts paste karein.");
    return;
  }

  cleanBtn.disabled = true;
  cleanBtn.innerHTML = "Cleaning...";

  statusBox.style.display = "block";
  statusBox.innerHTML = "Contacts process ho rahe hain...";

  setTimeout(function(){

    var lines = text.split(/\r?\n/);

    var contacts = {};
    var order = [];

    var possibleName = "";

    var processed = 0;
    var duplicateCount = 0;

    for(
      var i = 0;
      i < lines.length;
      i++
    ){

      var line = lines[i].trim();

      if(line === ""){
        continue;
      }

      if(isIgnoredLine(line)){
        continue;
      }

      var number = getIndianNumber(line);

      if(number !== null){

        processed++;

        if(processed > 3000){
          break;
        }

        var name = possibleName;

        if(name === ""){
          name = "Unknown";
        }

        if(!contacts[number]){

          contacts[number] =
            name + " +91" + number;

          order.push(number);

        }else{

          duplicateCount++;

        }

        possibleName = "";

      }else{

        possibleName = line;

      }

    }

    var finalList = [];

    for(
      var j = 0;
      j < order.length;
      j++
    ){

      finalList.push(
        contacts[order[j]]
      );

    }

    output.value =
      finalList.join("\n");

    resultBox.style.display =
      "block";

    statusBox.innerHTML =
      "<b>Total clean contacts: " +
      finalList.length +
      "</b><br>" +
      "Duplicates removed: " +
      duplicateCount +
      "<br>" +
      "WhatsApp verification abhi pending hai.";

    cleanBtn.disabled = false;

    cleanBtn.innerHTML =
      "Clean Contacts & Remove Duplicates";

  },100);

};

copyBtn.onclick = function(){

  if(output.value === ""){

    alert(
      "Pehle contacts clean karein."
    );

    return;

  }

  output.focus();
  output.select();

  try{

    document.execCommand("copy");

    copyBtn.innerHTML =
      "✓ Copied Successfully";

  }catch(error){

    alert(
      "Copy nahi hua. Output ko manually select karke copy karein."
    );

  }

  setTimeout(function(){

    copyBtn.innerHTML =
      "Copy Clean List";

  },2000);

};