import React, { useState } from 'react';
import '../styles/Login.css';

function Login({ onLogin, onSignup }) {
    const [isSignup, setIsSignup] = useState(false);
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!username.trim() || !password.trim()) {
            alert('Please fill in all fields');
            return;
        }

        if (isSignup) {
            if (password !== confirmPassword) {
                alert('Passwords do not match');
                return;
            }
            if (onSignup(username, password)) {
                setUsername('');
                setPassword('');
                setConfirmPassword('');
                setIsSignup(false);
            }
        } else {
            if (onLogin(username, password)) {
                setUsername('');
                setPassword('');
            }
        }
    };

    return (
        <div className="login-container">
            <div className="login-box">
                <h1>💰 Expense Tracker</h1>
                <p className="subtitle">Manage your expenses smartly</p>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label htmlFor="username">Username</label>
                        <input
                            type="text"
                            id="username"
                            placeholder="Enter your username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </div>

                    <div className="form-group">
                        <label htmlFor="password">Password</label>
                        <input
                            type="password"
                            id="password"
                            placeholder="Enter your password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </div>

                    {isSignup && (
                        <div className="form-group">
                            <label htmlFor="confirmPassword">Confirm Password</label>
                            <input
                                type="password"
                                id="confirmPassword"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                        </div>
                    )}

                    <button type="submit" className="submit-btn">
                        {isSignup ? 'Sign Up' : 'Login'}
                    </button>
                </form>

                <div className="toggle-form">
                    <p>
                        {isSignup ? 'Already have an account?' : "Don't have an account?"}
                        <button
                            type="button"
                            className="toggle-btn"
                            onClick={() => setIsSignup(!isSignup)}
                        >
                            {isSignup ? 'Login' : 'Sign Up'}
                        </button>
                    </p>
                </div>

                <div className="demo-credentials">
                    <p>Demo Account:</p>
                    <small>Username: demo | Password: demo123</small>
                </div>
            </div>
        </div>
    );
}

export default Login;
