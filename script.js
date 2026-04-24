function getRecommendation() {
  let mental = document.getElementById("mental").checked;
  let financial = document.getElementById("financial").checked;
  let loss = document.getElementById("loss").checked;

  let message = "Recommended Resources: ";

  if (mental) {
    message += "Mental Health Services, ";
  }

  if (financial) {
    message += "Social Security Help, ";
  }

  if (loss) {
    message += "Grief Counseling, ";
  }

  if (!mental && !financial && !loss) {
    message = "Please select at least one option.";
  }

  document.getElementById("result").innerText = message;
}