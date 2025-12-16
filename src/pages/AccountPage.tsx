import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Package, MapPin, LogOut } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useAuth } from '@/context/AuthContext';

const AccountPage = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated, logout, orders } = useAuth();

  if (!isAuthenticated) {
    navigate('/login');
    return null;
  }

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 lg:px-8 py-8">
        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="heading-display mb-8">
          MY ACCOUNT
        </motion.h1>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Profile Card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="bg-card rounded-lg p-6 shadow-card">
            <div className="flex items-center space-x-4 mb-6">
              <div className="w-16 h-16 bg-secondary rounded-full flex items-center justify-center">
                <User size={32} className="text-muted-foreground" />
              </div>
              <div>
                <h2 className="font-display text-xl">{user?.name}</h2>
                <p className="text-muted-foreground text-sm">{user?.email}</p>
              </div>
            </div>
            <Button variant="outline" className="w-full" onClick={() => { logout(); navigate('/'); }}>
              <LogOut size={18} className="mr-2" /> Sign Out
            </Button>
          </motion.div>

          {/* Orders */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }} className="lg:col-span-2 bg-card rounded-lg p-6 shadow-card">
            <div className="flex items-center space-x-2 mb-6">
              <Package size={24} />
              <h2 className="font-display text-2xl">ORDER HISTORY</h2>
            </div>
            {orders.length === 0 ? (
              <div className="text-center py-12">
                <Package size={48} className="mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">No orders yet</p>
                <Button onClick={() => navigate('/shop')}>Start Shopping</Button>
              </div>
            ) : (
              <div className="space-y-4">
                {orders.map((order) => (
                  <div key={order.id} className="border border-border rounded-lg p-4">
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <p className="font-medium">Order #{order.id.slice(0, 8).toUpperCase()}</p>
                        <p className="text-sm text-muted-foreground">{new Date(order.createdAt).toLocaleDateString()}</p>
                      </div>
                      <span className="px-3 py-1 bg-accent/20 text-accent text-xs font-medium rounded-full uppercase">
                        {order.status}
                      </span>
                    </div>
                    <p className="text-sm">{order.items.length} item(s) • ৳{order.total.toLocaleString()}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>

          {/* Addresses */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="lg:col-span-3 bg-card rounded-lg p-6 shadow-card">
            <div className="flex items-center space-x-2 mb-6">
              <MapPin size={24} />
              <h2 className="font-display text-2xl">SAVED ADDRESSES</h2>
            </div>
            {user?.addresses.length === 0 ? (
              <p className="text-muted-foreground">No saved addresses yet. Addresses will be saved during checkout.</p>
            ) : (
              <div className="grid md:grid-cols-2 gap-4">
                {user?.addresses.map((addr) => (
                  <div key={addr.id} className="border border-border rounded-lg p-4">
                    <p className="font-medium">{addr.name}</p>
                    <p className="text-sm text-muted-foreground">{addr.address}, {addr.city} {addr.postalCode}</p>
                    <p className="text-sm text-muted-foreground">{addr.phone}</p>
                  </div>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default AccountPage;
