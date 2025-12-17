fetch("http://localhost:3000/api/ai/ask", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
        question: "김밥을 만들어보려고 해. 필요한 재료들이랑 만드는 방법에 대해 알려줘"
    })
})
    .then(res => res.json())
    .then(data => console.log(data))
    .catch(console.error);
