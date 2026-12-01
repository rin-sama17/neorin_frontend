export const dynamic = 'force-dynamic';
import { getOrders } from '@/(main)/services';
import DashboardHomePage from './components/DashboardHomePage';

const Dashboard = async () => {
  const orders = await getOrders();
  return (
    <div>
      <DashboardHomePage orders={orders.data} />
    </div>
  );
};

export default Dashboard;
