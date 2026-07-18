const container = document.querySelector(".container")
async function getcomments() {
    const response = await fetch ("https://jsonplaceholder.typicode.com/users")
    const date = await response.json()
    renderInUi(date,container)
    console.log(date);
    
}
getcomments();
function renderInUi(List,container) {
    container.innerHTML="";
    List.forEach((comments) => {
        const div = document.createElement("div")
        div.classList.add("comment-box")
        div.innerHTML = `<h4>name: ${comments.name}</h4><div>username:${comments.username}</div> <div>address:${comments.address.street}</div> <div>phone:${comments.phone}</div>`;
        container.appendChild(div )
    });
}