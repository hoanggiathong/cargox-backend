import { User } from '../models/user.model'
import { FreightOrder } from '../models/freight-order.model'
import { Bid } from '../models/bid.model'

export class DashboardService {
  async getAdminStats() {
    const [
      totalOrders,
      waitingBidOrders,
      inProgressOrders,
      deliveredOrders,
      totalCustomers,
      totalCarriers,
      totalBids,
    ] = await Promise.all([
      FreightOrder.countDocuments(),
      FreightOrder.countDocuments({ status: 'WAITING_BID' }),
      FreightOrder.countDocuments({
        status: {
          $in: [
            'BID_SELECTED',
            'WAITING_PICKUP',
            'PICKED_UP',
            'IN_TRANSIT',
            'ARRIVED_DESTINATION',
            'OUT_FOR_DELIVERY',
          ],
        },
      }),
      FreightOrder.countDocuments({ status: 'DELIVERED' }),
      User.countDocuments({ role: 'CUSTOMER' }),
      User.countDocuments({ role: { $in: ['CARRIER', 'DRIVER'] } }),
      Bid.countDocuments(),
    ])

    return {
      totalOrders,
      waitingBidOrders,
      inProgressOrders,
      deliveredOrders,
      totalCustomers,
      totalCarriers,
      totalBids,
    }
  }
}