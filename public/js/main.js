const messageButton = document.getElementById("msg-btn");
const output = document.getElementById("output");

messageButton.addEventListener("click", async () => {
  try {
    const res = await fetch("http://localhost:8000/api/messages");
    if (!res) console.error("Cannot fetch messages");
    const data = await res.json();
    output.innerHTML = "";
    data.forEach((msg) => {
      const div = document.createElement("div");
      div.className = "message-card";

      const user = document.createElement("h2");
      user.textContent = msg.user;
      user.className = "message-user";

      const text = document.createElement("h3");
      text.textContent = msg.text;
      text.className = "message-text";

      const deleteBtn = document.createElement("button");
      deleteBtn.textContent = "Delete";
      deleteBtn.className = "message-delete-btn";

      //add eventlistner to delete the message
      deleteBtn.addEventListener("click", async (e) => {
        e.preventDefault();

        try {
          const res = await fetch(`/api/messages/${msg._id}`, {
            method: "DELETE",
          });

          if (!res.ok) {
            // Read the error message from the server
            const errorData = await res.json().catch(() => res.text());
            console.error(`Server Error ${res.status}:`, errorData);
            throw new Error(`Delete failed: ${res.status}`);
          }
        } catch (err) {
          // This catches both network errors and the thrown error above
          console.error({ err: "Something went wrong", details: err.message });
        }
      });

      const fullDateStr = new Date(msg.added).toString();
      const dateStr = fullDateStr.slice(0, fullDateStr.lastIndexOf("GMT"));

      const date = document.createElement("p");
      date.textContent = dateStr;
      date.className = "message-date";

      div.appendChild(user);
      div.appendChild(text);
      div.appendChild(deleteBtn);
      div.appendChild(date);
      output.appendChild(div);
    });
  } catch (error) {
    console.error("Something went wrong");
  }
});
