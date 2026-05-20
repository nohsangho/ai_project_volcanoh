// HTML에서 필요한 요소를 찾습니다.
const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const resultArea = document.getElementById("resultArea");

// 요소를 찾지 못하면 콘솔에 오류를 남깁니다.
if (!nameInput || !startButton || !resultArea) {
  console.error("HTML 요소를 찾을 수 없습니다. HTML의 id를 확인해주세요.");
}

// 메시지를 화면에 표시하는 함수입니다.
function showMessage(text, type) {
  // 기존 메시지를 지웁니다.
  resultArea.innerHTML = "";

  // 새 메시지 박스를 만듭니다.
  const messageBox = document.createElement("div");
  messageBox.className = type;
  messageBox.textContent = text;

  // 메시지를 화면에 추가합니다.
  resultArea.appendChild(messageBox);
}

// 버튼을 눌렀을 때 실행되는 함수입니다.
function handleStartClick() {
  // 입력값의 앞뒤 공백을 제거합니다.
  const name = nameInput.value.trim();

  if (name) {
    showMessage(`${name}님, 환영합니다! AI 협업 개발 실습을 시작합니다.`, "success");
  } else {
    showMessage("이름을 입력한 뒤 다시 시도해주세요", "warning");
  }
}

// 버튼 클릭 이벤트를 연결합니다.
startButton.addEventListener("click", handleStartClick);
