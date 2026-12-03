import API_URL from '../config/api';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';


const ManageUsers = () => {
    const { token, user } = useAuth();

    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [successMessage, setSuccessMessage] = useState('');

    
   
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                const response = await fetch(`${API_URL}/api/users`, {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                });

                const data = await response.json();

                if (!response.ok) {
                    throw new Error(data.error || 'Unable to retrieve users');
                }

                setUsers(data);

            } catch (error) {
                console.error('Error fetching users:', error);
                setError(error.message);

            } finally {
                setLoading(false);
            }
        };

        fetchUsers();

    }, [token]);



    //delete a user
    const handleDelete = async (userId) => {
        const confirmed = window.confirm(
            'Are you sure you want to delete this user?'
        );

        if (!confirmed) return;

        setError('');
        setSuccessMessage('');

        try {
            const response = await fetch(
                `${API_URL}/api/users/${userId}`,
                {
                    method: 'DELETE',
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            const data = await response.json();

            if (!response.ok) {
                throw new Error(data.error || 'Unable to delete user');
            }

            setUsers(prevUsers =>
                prevUsers.filter(user => user.id !== userId)
            );
            setSuccessMessage('User deleted successfully!');
        } catch (error) {
            console.error('Error deleting user:', error);
            setError(error.message);
        }
    };
    if (loading) return <p>Loading users...</p>;

    return (
        <div className="manage-users">
            <h1>Manage Users</h1>

            {error && <p className="error-message">{error}</p>}
            {successMessage && (
                <p className="success-message">{successMessage}</p>
            )}

            {users.length === 0 ? (
                <p>No users</p>
            ) : (
                <table>
                    <thead>
                        <tr>
                            <th>Username</th>
                            <th>Email</th>
                            <th>Role</th>
                            <th>Actions</th>
                        </tr>
                    </thead>

                    <tbody>
                        {users.map((listedUser) => (
                            <tr key={listedUser.id}>
                                <td>{listedUser.username}</td>
                                <td>{listedUser.email}</td>
                                <td>
                                    {listedUser.isAdmin ? 'Admin' : 'Customer'}
                                </td>
                                <td>
                                    {listedUser.id === user.id ? (
                                        <span>Current account</span>
                                    ) : (
                                        <button 
                                            onClick={() => handleDelete(listedUser.id)}
                                        >
                                            Delete
                                        </button>
                                    )}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            )}
        </div>
    );
};

export default ManageUsers;