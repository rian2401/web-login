document.getElementById('loginForm').addEventListener('submit', function(event) {
    event.preventDefault(); // Mencegah submit default

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const errorMessage = document.getElementById('errorMessage');
    const successMessage = document.getElementById('successMessage');
    const loginBtn = document.getElementById('loginBtn');

    // Reset pesan
    errorMessage.textContent = '';
    successMessage.textContent = '';

    // Validasi dasar
    if (username === '' || password === '') {
        errorMessage.textContent = 'Please fill in all fields.';
        return;
    }

    // Simulasi loading
    loginBtn.textContent = 'Logging in...';
    loginBtn.disabled = true;

    // Simulasi delay login (seperti API call)
    setTimeout(() => {
        // Simulasi login (ganti dengan logika nyata)
        if (username === 'admin' && password === 'password') {
            successMessage.textContent = 'Login successful! Redirecting...';
            // Redirect setelah sukses (ganti dengan halaman nyata)
            setTimeout(() => {
                window.location.href = 'dashboard.html'; // Atau halaman lain
            }, 1500);
        } else {
            errorMessage.textContent = 'Invalid username or password.';
        }

        // Reset button
        loginBtn.textContent = 'Login';
        loginBtn.disabled = false;
    }, 2000); // Delay 2 detik untuk efek
});