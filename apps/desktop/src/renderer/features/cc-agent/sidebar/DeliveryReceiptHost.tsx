import { useEffect, useState } from 'react';

import { DeliveryReceiptDialog } from './DeliveryReceiptDialog';
import {
  subscribeDeliveryReceiptRequest,
  takePendingDeliveryReceipt,
  type DeliveryReceiptOpenRequest,
} from './deliveryReceiptRequest';

export function DeliveryReceiptHost() {
  const [request, setRequest] = useState<DeliveryReceiptOpenRequest | null>(null);
  useEffect(() => {
    const pending = takePendingDeliveryReceipt();
    if (pending) setRequest(pending);
    return subscribeDeliveryReceiptRequest(setRequest);
  }, []);
  if (!request) return null;
  return (
    <DeliveryReceiptDialog
      key={request.sessionId}
      sessionId={request.sessionId}
      returnFocus={request.returnFocus}
      onClose={() => setRequest(null)}
    />
  );
}
