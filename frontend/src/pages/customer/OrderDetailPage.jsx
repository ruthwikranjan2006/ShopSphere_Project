import { useCallback, useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft } from 'lucide-react';
import AccountLayout from '../../layouts/AccountLayout';
import { cancelOrder, fetchOrderDetail } from '../../services/orderService';
import { formatCurrency, formatDate } from '../../utils/format';
import Badge from '../../components/ui/Badge';
import Button from '../../components/ui/Button';
import ConfirmDialog from '../../components/ui/ConfirmDialog';
import LoadingSpinner from '../../components/ui/LoadingState';
import ErrorState from '../../components/ui/ErrorState';
import { useToast } from '../../context/ToastContext';

export default function OrderDetailPage() {
  const { id } = useParams();
  const [order, setOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [confirmCancel, setConfirmCancel] = useState(false);
  const [cancelling, setCancelling] = useState(false);
  const { showToast } = useToast();

  const loadOrder = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const data = await fetchOrderDetail(id);
      setOrder(data);
    } catch (err) {
      setError(err.message || 'Unable to load order.');
    } finally {
      setLoading(false);
    }
  }, [id]);

  useEffect(() => {
    loadOrder();
  }, [loadOrder]);

  const handleCancelOrder = async () => {
    if (!order) return;
    setCancelling(true);
    try {
      const updated = await cancelOrder(order.id);
      setOrder(updated);
      setConfirmCancel(false);
      showToast({ title: `Order ${order.orderNumber} cancelled`, variant: 'success' });
    } catch (err) {
      showToast({ title: err.message || 'Unable to cancel order', variant: 'error' });
    } finally {
      setCancelling(false);
    }
  };

  if (loading) {
    return (
      <AccountLayout title="Order Details">
        <LoadingSpinner label="Loading order details..." />
      </AccountLayout>
    );
  }

  if (error || !order) {
    return (
      <AccountLayout title="Order Details">
        <ErrorState description={error} onRetry={loadOrder} />
      </AccountLayout>
    );
  }

  const canCancel = order.orderStatus === 'PENDING' || order.orderStatus === 'CONFIRMED';

  return (
    <AccountLayout
      title={`Order ${order.orderNumber}`}
      description={`Placed on ${formatDate(order.createdAt)}`}
    >
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/account/orders"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-secondary hover:text-navy"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Order History
          </Link>

          {canCancel && (
            <Button variant="secondary" size="sm" onClick={() => setConfirmCancel(true)}>
              Cancel Order
            </Button>
          )}
        </div>

        <div className="grid gap-6 sm:grid-cols-2">
          <div className="rounded-lg border border-border bg-surface p-5 text-xs leading-5">
            <p className="font-semibold uppercase tracking-wider text-ink-secondary">Status</p>
            <div className="mt-3 flex flex-wrap gap-3">
              <Badge plain tone={order.orderStatus === 'CANCELLED' ? 'danger' : 'accent'}>
                Order: {order.orderStatus}
              </Badge>
              <Badge plain tone={order.paymentStatus === 'PAID' ? 'success' : 'neutral'}>
                {`Payment: ${order.paymentStatus}`}
              </Badge>
            </div>
            <p className="mt-3 text-ink-secondary">
              Method: {order.payment?.paymentMethod || 'CASH_ON_DELIVERY'}
            </p>
          </div>

          <div className="rounded-lg border border-border bg-surface p-5 text-xs leading-5">
            <p className="font-semibold uppercase tracking-wider text-ink-secondary">
              Shipping Snapshot
            </p>
            <p className="mt-2 font-semibold text-navy">{order.shippingFullName}</p>
            <p className="text-ink-secondary">{order.shippingAddressLine}</p>
            <p className="text-ink-secondary">
              {order.shippingCity}, {order.shippingState} {order.shippingPostalCode}
            </p>
            <p className="mt-1 text-ink-secondary">{order.shippingPhone}</p>
          </div>
        </div>

        <div className="rounded-lg border border-border bg-surface p-6">
          <h2 className="text-sm font-semibold text-navy">Purchased Items</h2>
          <ul className="mt-4 divide-y divide-border">
            {order.items.map((item) => (
              <li key={item.id} className="flex items-center justify-between gap-4 py-3.5 text-sm">
                <div className="flex items-center gap-3">
                  <img
                    src={item.product?.images?.[0]?.imageUrl || '/images/products/ceramic-vessel.jpg'}
                    alt={item.productName}
                    className="h-14 w-11 rounded border border-border bg-surface-muted object-cover"
                  />
                  <div>
                    <p className="font-medium text-navy">{item.productName}</p>
                    <p className="text-xs text-ink-secondary">
                      SKU: {item.sku} &bull; {formatCurrency(item.unitPrice)} × {item.quantity}
                    </p>
                  </div>
                </div>
                <span className="font-medium text-navy tabular-nums">
                  {formatCurrency(item.lineTotal)}
                </span>
              </li>
            ))}
          </ul>

          <dl className="mt-4 space-y-2 border-t border-border pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-secondary">Subtotal</dt>
              <dd className="tabular-nums">{formatCurrency(order.subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-secondary">Discount</dt>
              <dd className="text-success tabular-nums">-{formatCurrency(order.discount)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-secondary">Shipping</dt>
              <dd className="tabular-nums">{formatCurrency(order.shippingCost)}</dd>
            </div>
            <div className="flex justify-between border-t border-border pt-2 font-semibold text-navy">
              <dt>Total</dt>
              <dd className="tabular-nums">{formatCurrency(order.total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <ConfirmDialog
        isOpen={confirmCancel}
        onClose={() => setConfirmCancel(false)}
        onConfirm={handleCancelOrder}
        loading={cancelling}
        title="Cancel order"
        message={`Are you sure you want to cancel order ${order.orderNumber}? Reserved stock will be restored.`}
        confirmLabel="Cancel Order"
      />
    </AccountLayout>
  );
}
