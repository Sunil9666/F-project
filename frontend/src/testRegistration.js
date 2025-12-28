// Debug script to test registration API
const testRegistration = async () => {
  try {
    console.log('Starting registration test...');
    
    const payload = {
      username: 'debuguser123',
      email: 'debuguser@test.com',
      password: 'password123',
      confirmPassword: 'password123'
    };
    
    console.log('Sending payload:', payload);
    
    const response = await fetch('http://localhost:5000/api/auth/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload)
    });
    
    console.log('Response status:', response.status);
    console.log('Response statusText:', response.statusText);
    
    const data = await response.json();
    console.log('Response data:', data);
    
    return data;
  } catch (error) {
    console.error('Test error:', error);
    console.error('Error type:', error.constructor.name);
    console.error('Error message:', error.message);
  }
};

// Run the test when you paste this in browser console
testRegistration();
