import { writable } from 'svelte/store';
import type { User } from '$lib/types/user';

function createUserStore() {
	const stored = typeof sessionStorage !== 'undefined' ? sessionStorage.getItem('user') : null;
	const initial: User | null = stored ? JSON.parse(stored) : null;

	const { subscribe, set } = writable<User | null>(initial);

	subscribe((val) => {
		if (typeof sessionStorage !== 'undefined') {
			if (val) {
				sessionStorage.setItem('user', JSON.stringify(val));
			} else {
				sessionStorage.removeItem('user');
			}
		}
	});

	return {
		subscribe,
		login(user: User) {
			set(user);
		},
		logout() {
			set(null);
		}
	};
}

export const user = createUserStore();
