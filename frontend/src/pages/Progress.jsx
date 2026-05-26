function Progress() {
  const solvedQuestions = JSON.parse(
    localStorage.getItem("solvedQuestions") || "[]",
  );

  return (
    <div>
      <h2>Your Progress</h2>

      <p>Questions Solved: {solvedQuestions.length}</p>
    </div>
  );
}

export default Progress;
