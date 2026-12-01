import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, CustomerInfo } from '../types/order';
import { formatPhoneBR } from '../utils/phoneMask';

const STORAGE_KEY = 'pao-dourado:order-v1';

interface PersistedOrderState {
  quantities: Record<string, number>;
  customer: CustomerInfo;
}

export interface OrderActionFeedback {
  id: number;
  productName: string;
  delta: number;
}

const DEFAULT_CUSTOMER: CustomerInfo = {
  name: '',
  phone: '',
  address: '',
  freeTextOrder: '',
  notes: '',
};

function loadInitialState(): PersistedOrderState {
  if (typeof window === 'undefined') {
    return { quantities: {}, customer: DEFAULT_CUSTOMER };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { quantities: {}, customer: DEFAULT_CUSTOMER };
    }

    const parsed = JSON.parse(raw) as Partial<PersistedOrderState>;
    const validProductIds = new Set(PRODUCTS.map((p) => p.id));
    const cleanQuantities: Record<string, number> = {};

    if (parsed.quantities && typeof parsed.quantities === 'object') {
      for (const [id, qty] of Object.entries(parsed.quantities)) {
        if (validProductIds.has(id) && typeof qty === 'number' && qty > 0) {
          cleanQuantities[id] = Math.min(99, Math.floor(qty));
        }
      }
    }

    const rawCustomer = parsed.customer;
    const customer: CustomerInfo = {
      name: typeof rawCustomer?.name === 'string' ? rawCustomer.name : '',
      phone: typeof rawCustomer?.phone === 'string' ? formatPhoneBR(rawCustomer.phone) : '',
      address: typeof rawCustomer?.address === 'string' ? rawCustomer.address : '',
      freeTextOrder: typeof rawCustomer?.freeTextOrder === 'string' ? rawCustomer.freeTextOrder : '',
      notes: typeof rawCustomer?.notes === 'string' ? rawCustomer.notes : '',
    };

    return { quantities: cleanQuantities, customer };
  } catch {
    return { quantities: {}, customer: DEFAULT_CUSTOMER };
  }
}

export function useOrderState() {
  const initial = useMemo(() => loadInitialState(), []);
  const [quantities, setQuantities] = useState<Record<string, number>>(initial.quantities);
  const [customer, setCustomer] = useState<CustomerInfo>(initial.customer);
  const [lastAction, setLastAction] = useState<OrderActionFeedback | null>(null);

  useEffect(() => {
    try {
      const payload: PersistedOrderState = { quantities, customer };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [quantities, customer]);

  const setItemQuantity = useCallback((productId: string, nextQuantity: number) => {
    const clamped = Math.max(0, Math.min(99, Math.floor(nextQuantity)));
    const product = PRODUCTS.find((p) => p.id === productId);

    setQuantities((prev) => {
      const current = prev[productId] || 0;
      if (current === clamped) return prev;

      if (product) {
        setLastAction({
          id: Date.now(),
          productName: product.name,
          delta: clamped - current,
        });
      }

      if (clamped === 0) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }

      return { ...prev, [productId]: clamped };
    });
  }, []);

  const incrementItem = useCallback((productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);

    setQuantities((prev) => {
      const current = prev[productId] || 0;
      if (current >= 99) return prev;

      if (product) {
        setLastAction({
          id: Date.now(),
          productName: product.name,
          delta: 1,
        });
      }

      return { ...prev, [productId]: current + 1 };
    });
  }, []);

  const decrementItem = useCallback((productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);

    setQuantities((prev) => {
      const current = prev[productId] || 0;
      if (current <= 0) return prev;

      if (product) {
        setLastAction({
          id: Date.now(),
          productName: product.name,
          delta: -1,
        });
      }

      if (current === 1) {
        const next = { ...prev };
        delete next[productId];
        return next;
      }

      return { ...prev, [productId]: current - 1 };
    });
  }, []);

  const clearCart = useCallback(() => {
    setQuantities({});
  }, []);

  const updateCustomerField = useCallback(
    (field: keyof CustomerInfo, value: string) => {
      const normalized = field === 'phone' ? formatPhoneBR(value) : value;
      setCustomer((prev) => ({
        ...prev,
        [field]: normalized,
      }));
    },
    [],
  );

  const cartItems: CartItem[] = useMemo(() => {
    return PRODUCTS.reduce<CartItem[]>((acc, product) => {
      const qty = quantities[product.id] || 0;
      if (qty > 0) {
        acc.push({ product, quantity: qty });
      }
      return acc;
    }, []);
  }, [quantities]);

  const totalItemsCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const catalogTotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cartItems],
  );

  return {
    quantities,
    cartItems,
    totalItemsCount,
    catalogTotal,
    customer,
    lastAction,
    incrementItem,
    decrementItem,
    setItemQuantity,
    clearCart,
    updateCustomerField,
  };
}
