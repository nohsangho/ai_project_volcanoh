// HTML에서 필요한 요소들을 찾기
const nameInput = document.getElementById("nameInput");
const startButton = document.getElementById("startButton");
const resultArea = document.getElementById("resultArea");

// 요소를 찾지 못하면 에러를 기록하고 중단
if (!nameInput || !startButton || !resultArea) {
  console.error("HTML 요소를 찾을 수 없습니다. HTML의 id를 확인하세요.");
}

// 사용자의 메시지를 화면에 표시하는 함수
function showMessage(text, type) {
  // 기존 메시지 삭제
  resultArea.innerHTML = "";

  // 새로운 메시지 박스 만들기
  const messageBox = document.createElement("div");
  messageBox.className = type;
  messageBox.textContent = text;

  // 메시지를 화면에 추가
  resultArea.appendChild(messageBox);
}

// 버튼을 클릭했을 때 실행되는 함수
function handleStartClick() {
  // 입력된 이름 가져오기 (앞뒤 공백 제거)
  const name = nameInput.value.trim();

  if (name) {
    // 이름이 있으면 성공 메시지 표시
    showMessage(`${name}님, 환영합니다! AI 협업 개발 실습을 시작합니다.`, "success");
  } else {
    // 이름이 없으면 경고 메시지 표시
    showMessage("이름을 먼저 입력해주세요.", "warning");
  }
}

// 버튼에 클릭 이벤트 연결
startButton.addEventListener("click", handleStartClick);