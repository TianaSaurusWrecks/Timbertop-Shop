import { useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const navigate = useNavigate();

    return (
        <main className="admin-dashboard">
            <h1>Admin Dashboard</h1>
            <p>Welcome to Timbertop United Administration</p>

            <section className="admin-sections">
                <div className="admin-card">
                    <h2>Manage Products</h2>
                    <p>View, add, edit and delete shop products and inventory.</p>
                    <button onClick={() => navigate('/admin/products')}>
                        Manage Products
                    </button>
                </div>

                <div className="admin-card">
                    <h2>Manage Users</h2>
                    <p>View and manage registered user accounts.</p>
                    <button onClick={() => navigate('/admin/users')}>
                        Manage Users
                    </button>
                </div>
            </section>
        </main>
    );
};

export default AdminDashboard;