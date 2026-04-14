// API base URL
const API_URL = 'http://localhost:5000/api';

// Check if user is logged in
function isLoggedIn() {
    return localStorage.getItem('token') !== null;
}

// Redirect if not logged in
function requireAuth() {
    if (!isLoggedIn() && window.location.pathname !== '/login' && window.location.pathname !== '/register') {
        window.location.href = '/login';
    }
}

// Handle registration
if (document.getElementById('registerForm')) {
    document.getElementById('registerForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        const confirmPassword = document.getElementById('confirmPassword').value;
        
        if (password !== confirmPassword) {
            showMessage('register', 'Passwords do not match!', 'error');
            return;
        }
        
        try {
            const response = await fetch(`${API_URL}/auth/register`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ name, email, password })
            });
            
            const data = await response.json();
            
            if (data.success) {
                showMessage('register', 'Registration successful! Redirecting to login...', 'success');
                setTimeout(() => {
                    window.location.href = '/login';
                }, 2000);
            } else {
                showMessage('register', data.message || 'Registration failed', 'error');
            }
        } catch (error) {
            showMessage('register', 'Network error. Please try again.', 'error');
        }
    });
}

// Handle login
if (document.getElementById('loginForm')) {
    document.getElementById('loginForm').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const email = document.getElementById('email').value;
        const password = document.getElementById('password').value;
        
        try {
            const response = await fetch(`${API_URL}/auth/login`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ email, password })
            });
            
            const data = await response.json();
            
            if (data.success) {
                localStorage.setItem('token', data.token);
                localStorage.setItem('user', JSON.stringify(data.user));
                showMessage('login', 'Login successful! Redirecting...', 'success');
                setTimeout(() => {
                    window.location.href = '/dashboard';
                }, 1000);
            } else {
                showMessage('login', data.message || 'Login failed', 'error');
            }
        } catch (error) {
            showMessage('login', 'Network error. Please try again.', 'error');
        }
    });
}

// Handle logout
const logoutBtn = document.getElementById('logoutBtn');
if (logoutBtn) {
    logoutBtn.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    });
}

// Load dashboard data
if (window.location.pathname === '/dashboard') {
    // Check authentication
    if (!isLoggedIn()) {
        window.location.href = '/login';
    }
    
    // Display user name
    const user = JSON.parse(localStorage.getItem('user'));
    if (user && document.getElementById('userName')) {
        document.getElementById('userName').textContent = `Welcome, ${user.name}`;
    }
    
    // Load submissions
    loadSubmissions();
    
    // Handle form submission
    document.getElementById('formSubmission').addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const formType = document.getElementById('formType').value;
        const formDataText = document.getElementById('formData').value;
        
        try {
            let formData;
            try {
                formData = JSON.parse(formDataText);
            } catch (e) {
                showFormMessage('Invalid JSON format!', 'error');
                return;
            }
            
            const response = await fetch(`${API_URL}/forms/submit`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                },
                body: JSON.stringify({ formType, data: formData })
            });
            
            const data = await response.json();
            
            if (data.success) {
                showFormMessage('Form submitted successfully!', 'success');
                document.getElementById('formSubmission').reset();
                loadSubmissions();
            } else {
                showFormMessage(data.message || 'Submission failed', 'error');
            }
        } catch (error) {
            showFormMessage('Network error. Please try again.', 'error');
        }
    });
}

// Load user's form submissions
async function loadSubmissions() {
    try {
        const response = await fetch(`${API_URL}/forms/my-submissions`, {
            headers: {
                'Authorization': `Bearer ${localStorage.getItem('token')}`
            }
        });
        
        const data = await response.json();
        
        if (data.success && data.data.length > 0) {
            displaySubmissions(data.data);
        } else {
            document.getElementById('submissionsList').innerHTML = '<p>No submissions found. Create your first form!</p>';
        }
    } catch (error) {
        document.getElementById('submissionsList').innerHTML = '<p>Error loading submissions</p>';
    }
}

// Display submissions
function displaySubmissions(submissions) {
    const container = document.getElementById('submissionsList');
    container.innerHTML = '';
    
    submissions.forEach(sub => {
        const div = document.createElement('div');
        div.className = 'submission-item';
        div.innerHTML = `
            <h4>${sub.formType.toUpperCase()}</h4>
            <p><strong>Status:</strong> ${sub.status}</p>
            <p><strong>Data:</strong> ${JSON.stringify(sub.data, null, 2)}</p>
            <p><small>Created: ${new Date(sub.createdAt).toLocaleString()}</small></p>
            <div class="submission-actions">
                <button onclick="deleteSubmission('${sub._id}')" class="btn-delete">Delete</button>
            </div>
        `;
        container.appendChild(div);
    });
}

// Delete submission
async function deleteSubmission(id) {
    if (confirm('Are you sure you want to delete this submission?')) {
        try {
            const response = await fetch(`${API_URL}/forms/${id}`, {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${localStorage.getItem('token')}`
                }
            });
            
            const data = await response.json();
            
            if (data.success) {
                loadSubmissions();
                showFormMessage('Submission deleted successfully!', 'success');
            }
        } catch (error) {
            showFormMessage('Error deleting submission', 'error');
        }
    }
}

// Helper functions
function showMessage(formId, message, type) {
    const messageDiv = document.getElementById('message');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

function showFormMessage(message, type) {
    const messageDiv = document.getElementById('formMessage');
    messageDiv.textContent = message;
    messageDiv.className = `message ${type}`;
    
    setTimeout(() => {
        messageDiv.style.display = 'none';
    }, 3000);
}

// Run auth check on page load
requireAuth();