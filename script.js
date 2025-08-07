fetch('https://jsonplaceholder.typicode.com/userss')
  .then(res => res.json())
  .then(data => {
    const container = document.getElementById('userContainer');



    const html = data.map(user => {
      return `
        <div class="user-card">
          <p><strong>Roll no:</strong> ${user.id}</p>
          <h3>${user.name}</h3>
          <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Username:</strong> ${user.username}</p>
          <p><strong>Phone:</strong> ${user.phone}</p>
          <p><strong>City:</strong> ${user.address.city}</p>
          <p><strong>web:</strong> ${user.website}</p>

        </div>
      `;


    }).join('');

    container.innerHTML = html;
  })
  .catch(err => {
    console.log("Error:", err);
  });


