import streamlit as st


st.set_page_config(
    page_title="First Streamlit App",
    page_icon="✨",
    layout="centered",
)

st.title("AI 협업 개발 실습")
st.subheader("첫 번째 Streamlit 앱")

st.write(
    "이 앱은 Python과 Streamlit으로 만든 첫 번째 실습용 웹앱입니다. "
    "왼쪽 사이드바와 입력 위젯을 바꿔보며 앱이 어떻게 동작하는지 확인해보세요."
)

with st.sidebar:
    st.header("설정")
    user_name = st.text_input("이름", value="수강생")
    interest = st.selectbox(
        "관심 주제",
        ["Streamlit", "Python", "AI Agent", "데이터 분석"],
    )
    confidence = st.slider("오늘의 자신감", min_value=1, max_value=10, value=7)

st.divider()

st.metric(label="선택한 자신감 점수", value=f"{confidence}/10")

st.success(f"{user_name}님, 오늘은 {interest} 주제로 AI 협업 개발을 시작합니다.")

if st.button("실습 시작"):
    st.balloons()
    st.write("좋습니다. 이제 이 파일을 조금씩 수정하면서 Streamlit 앱을 확장해보세요.")
