import { getOrders } from '@/(main)/services';
import DashboardHomePage from './components/DashboardHomePage';

const Dashboard = async () => {
  const orders = await getOrders();
  console.log(orders);
  return (
    <div>
      <DashboardHomePage orders={orders.data} />
    </div>
  );
};

export default Dashboard;
