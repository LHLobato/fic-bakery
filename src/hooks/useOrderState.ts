import { useCallback, useEffect, useMemo, useState } from 'react';
import { PRODUCTS } from '../data/products';
import { CartItem, CustomerInfo } from '../types/order';
import { formatPhoneBR } from '../utils/phoneMask';

const SESSION_CART_KEY = 'cake10:tab-cart-v1';
const LEGACY_LOCAL_STORAGE_KEYS = ['cake10:order-v1', 'pao-dourado:order-v1'];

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

const VALID_PRODUCT_IDS = new Set(PRODUCTS.map((p) => p.id));

function purgeLegacyLocalStorage() {
  if (typeof window === 'undefined') return;
  try {
    for (const key of LEGACY_LOCAL_STORAGE_KEYS) {
      window.localStorage.removeItem(key);
    }
  } catch {
    // Ignore restricted storage environments
  }
}

function loadSessionQuantities(): Record<string, number> {
  if (typeof window === 'undefined') {
    return {};
  }

  try {
    const raw = window.sessionStorage.getItem(SESSION_CART_KEY);
    if (!raw) return {};

    const parsed = JSON.parse(raw) as unknown;
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return {};
    }

    const clean: Record<string, number> = {};
    for (const [id, qty] of Object.entries(parsed as Record<string, unknown>)) {
      if (
        VALID_PRODUCT_IDS.has(id) &&
        typeof qty === 'number' &&
        Number.isFinite(qty) &&
        qty > 0
      ) {
        clean[id] = Math.min(99, Math.floor(qty));
      }
    }

    return clean;
  } catch {
    return {};
  }
}

export function useOrderState() {
  const [quantities, setQuantities] = useState<Record<string, number>>(() => {
    purgeLegacyLocalStorage();
    return loadSessionQuantities();
  });

  // Personal data is kept strictly in component memory so it never leaks across users on shared devices
  const [customer, setCustomer] = useState<CustomerInfo>(DEFAULT_CUSTOMER);
  const [lastAction, setLastAction] = useState<OrderActionFeedback | null>(null);

  useEffect(() => {
    try {
      if (Object.keys(quantities).length === 0) {
        window.sessionStorage.removeItem(SESSION_CART_KEY);
      } else {
        window.sessionStorage.setItem(SESSION_CART_KEY, JSON.stringify(quantities));
      }
    } catch {
      // Ignore storage quota or private-mode restrictions
    }
  }, [quantities]);

  const setItemQuantity = useCallback((productId: string, nextQuantity: number) => {
    if (!VALID_PRODUCT_IDS.has(productId)) return;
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
    if (!VALID_PRODUCT_IDS.has(productId)) return;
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
    if (!VALID_PRODUCT_IDS.has(productId)) return;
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

  const clearCustomerData = useCallback(() => {
    setCustomer(DEFAULT_CUSTOMER);
  }, []);

  const resetOrder = useCallback(() => {
    setQuantities({});
    setCustomer(DEFAULT_CUSTOMER);
    try {
      window.sessionStorage.removeItem(SESSION_CART_KEY);
    } catch {
      // Ignore storage errors
    }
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
    clearCustomerData,
    resetOrder,
    updateCustomerField,
  };
}
