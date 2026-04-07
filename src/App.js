import React, { useState, useEffect } from 'react';
import Login from './components/Login';
import Dashboard from './components/Dashboard';
import './styles/App.css';

function App() {
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [currentUser, setCurrentUser] = useState(null);
    const [users, setUsers] = useState([]);

    useEffect(() => {
        // Load users from localStorage when component mounts
        const savedUsers = localStorage.getItem('users');
        if (savedUsers) {
            setUsers(JSON.parse(savedUsers));
        }
    }, []);

    useEffect(() => {
        // Save users to localStorage whenever they change
        if (users.length > 0) {
            localStorage.setItem('users', JSON.stringify(users));
        }
    }, [users]);

    const handleLogin = (username, password) => {
        let user = users.find(u => u.username === username && u.password === password);
        
        if (user) {
            setIsLoggedIn(true);
            setCurrentUser(user);
        } else {
            alert('Invalid credentials');
            return false;
        }
    };

    const handleSignup = (username, password) => {
        if (users.find(u => u.username === username)) {
            alert('Username already exists');
            return false;
        }
        
        const newUser = {
            id: Date.now(),
            username,
            password,
            expenses: []
        };
        
        setUsers([...users, newUser]);
        alert('Account created successfully! Please login.');
        return true;
    };

    const handleLogout = () => {
        setIsLoggedIn(false);
        setCurrentUser(null);
    };

    const updateUserExpenses = (expenses) => {
        const updatedUsers = users.map(u =>
            u.id === currentUser.id ? { ...u, expenses } : u
        );
        setUsers(updatedUsers);
        setCurrentUser({ ...currentUser, expenses });
    };

    return (
        <div className="app-container">
            {!isLoggedIn ? (
                <Login onLogin={handleLogin} onSignup={handleSignup} />
            ) : (
                <Dashboard
                    user={currentUser}
                    onLogout={handleLogout}
                    onUpdateExpenses={updateUserExpenses}
                />
            )}
        </div>
    );
}

export default App;
