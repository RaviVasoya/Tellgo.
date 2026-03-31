export const primaryOrder = {
  id: '2048348343944',
  title: 'South Africa eSIM',
  subtitle: '30-day prepaid travel data plan',
  checkoutMeta: 'Data 10GB / Validity 30 Days',
  deliveredAt: 'Completed Mar 01 - 11:40 PM',
  subtotal: 12,
  walletCredit: 2,
  pointsCredit: 0,
};

export function formatKwd(amount) {
  return `KWD ${Number(amount).toFixed(3)}`;
}

export function formatCredit(amount) {
  if (!amount) {
    return 'KWD 0.000';
  }
  return `KWD -${Number(amount).toFixed(3)}`;
}

export function getOrderTotal(order = primaryOrder) {
  return order.subtotal - order.walletCredit - order.pointsCredit;
}

export function getReorderParams(order = primaryOrder) {
  return {
    orderId: order.id,
    product: order.title,
    meta: order.checkoutMeta,
    subtotal: order.subtotal.toFixed(3),
    wallet: order.walletCredit.toFixed(3),
    points: order.pointsCredit.toFixed(3),
  };
}

export function getCheckoutSnapshot(params = {}) {
  const subtotal = parseAmount(params.subtotal, primaryOrder.subtotal);
  const walletCredit = parseAmount(params.wallet, primaryOrder.walletCredit);
  const pointsCredit = parseAmount(params.points, primaryOrder.pointsCredit);

  return {
    orderId: typeof params.orderId === 'string' ? params.orderId : primaryOrder.id,
    product: typeof params.product === 'string' ? params.product : primaryOrder.title,
    meta: typeof params.meta === 'string' ? params.meta : primaryOrder.checkoutMeta,
    subtotal,
    walletCredit,
    pointsCredit,
    total: subtotal - walletCredit - pointsCredit,
  };
}

function parseAmount(value, fallback) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : fallback;
}
