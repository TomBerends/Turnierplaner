function processCsvContent(content) {
  // Split plaintext CSV file content to rows with columns
  const rows = content
    .split('\n')
    .filter((it) => !!it)
    .map((row) => row.split(';').map((it) => it.replaceAll(/"(.*)"/g, '$1')));
  // Separate header from data
  const [header, ...data] = rows;
  // Map rows and columns from array to object with headers as property names
  const users = data
    .map((dataRow) =>
      dataRow.map((_value, index) => [header[index], dataRow[index]]),
    )
    .map((entries) => Object.fromEntries(entries));
  // Create a table row for each user
  users.forEach((dataRow, index) => {
    // Map data object's CSV header names to destructured variables
    const {
      Vorname: firstName,
      Nachname: lastName,
      Nutzernamen: userName,
      'E-Mail': email,
    } = dataRow;
    // Create user row from template HTML element
    const userRow = document.querySelector('#userRow').content.cloneNode(true);
    // Generate random password
    const generatedPassword = Math.random().toString(36).slice(-8);
    const lowercaseEmail = email.toLowerCase();
    // Change user row (template) content
    [firstName, lastName, userName, generatedPassword, lowercaseEmail].forEach(
      (value, i) => {
        const text = userRow.querySelector(`tr :nth-child(${i + 1}) span`);
        text.innerText = value;
        const input = userRow.querySelector(`tr :nth-child(${i + 1}) input`);
        input.name = `users[${index}][${input.name}]`;
        input.value = value;
      },
    );
    const select = userRow.querySelector(`tr :nth-child(6) select`);
    select.name = `users[${index}][${select.name}]`;
    // Add cloned and edited user row to DOM tree
    userTableBody.appendChild(userRow);
  });
  // Show user table with user rows
  document.querySelector('#userTable').classList.replace('hidden', 'flex');
  // Hide CSV file dropzone
  document.querySelector('#dropzone').classList.toggle('hidden');
}

function processCsvFile(file) {
  if (file.type !== 'text/csv') {
    return;
  }
  const reader = new FileReader();
  reader.addEventListener(
    'load',
    (_event) => {
      const content = reader.result;
      processCsvContent(content);
    },
    false,
  );
  reader.readAsText(file);
}
