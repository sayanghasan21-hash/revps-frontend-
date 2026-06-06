import { writable } from 'svelte/store';
import type { CartItem } from '$lib/types/cart';

function createCartStore() {
	const stored = typeof localStorage !== 'undefined' ? localStorage.getItem('cart') : null;
	const initial = stored ? JSON.parse(stored) : { items: [], isOpen: false };

	const { subscribe, set, update } = writable<{
		items: CartItem[];
		isOpen: boolean;
	}>(initial);

	subscribe((val) => {
		if (typeof localStorage !== 'undefined') {
			localStorage.setItem('cart', JSON.stringify(val));
		}
	});

	return {
		subscribe,
		addItem(item: CartItem) {
			update((state) => {
				const existing = state.items.find((i) => i.variantId === item.variantId);
				if (existing) {
					existing.qty += item.qty;
				} else {
					state.items.push(item);
				}
				return { ...state, isOpen: true, items: [...state.items] };
			});
		},
		removeItem(variantId: string) {
			update((state) => ({
				...state,
				items: state.items.filter((i) => i.variantId !== variantId)
			}));
		},
		updateQty(variantId: string, qty: number) {
			update((state) => ({
				...state,
				items: state.items.map((i) => (i.variantId === variantId ? { ...i, qty } : i))
			}));
		},
		clearCart() {
			set({ items: [], isOpen: false });
		},
		toggleOpen() {
			update((state) => ({ ...state, isOpen: !state.isOpen }));
		},
		open() {
			update((state) => ({ ...state, isOpen: true }));
		},
		close() {
			update((state) => ({ ...state, isOpen: false }));
		}
	};
}

export const cart = createCartStore();
