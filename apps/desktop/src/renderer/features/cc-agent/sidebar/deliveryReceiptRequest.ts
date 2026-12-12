export interface DeliveryReceiptOpenRequest {
  sessionId: string;
  returnFocus?: () => void;
}

type DeliveryReceiptListener = (request: DeliveryReceiptOpenRequest) => void;

const listeners = new Set<DeliveryReceiptListener>();

let pendingRequest: DeliveryReceiptOpenRequest | null = null;

export function requestOpenDeliveryReceipt(sessionId: string, returnFocus?: () => void): void {
  if (!sessionId) return;
  const request = returnFocus ? { sessionId, returnFocus } : { sessionId };
  if (listeners.size === 0) {
    pendingRequest = request;
    return;
  }
  pendingRequest = null;
  for (const listener of listeners) listener(request);
}

export function takePendingDeliveryReceipt(): DeliveryReceiptOpenRequest | null {
  const request = pendingRequest;
  pendingRequest = null;
  return request;
}

export function subscribeDeliveryReceiptRequest(listener: DeliveryReceiptListener): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
