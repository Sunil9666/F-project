(async () => {
  try {
    const email = `autotest${Date.now()}@example.com`;
    const password = 'password123';
    console.log('Using email:', email);

    const regRes = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ name: 'autotest', email, password })
    });

    console.log('REGISTER status:', regRes.status);
    const regText = await regRes.text();
    try { console.log('REGISTER body:', JSON.parse(regText)); } catch { console.log('REGISTER body:', regText); }

    const loginRes = await fetch('http://localhost:5000/api/auth/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });

    console.log('LOGIN status:', loginRes.status);
    const loginText = await loginRes.text();
    try { console.log('LOGIN body:', JSON.parse(loginText)); } catch { console.log('LOGIN body:', loginText); }
  } catch (err) {
    console.error('SCRIPT ERROR:', err);
  }
})();
