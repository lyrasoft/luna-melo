import { CartItem } from '../../../../types';
export declare function useLessonCartButtons(selector?: string): {
    off: typeof off;
    buy: typeof buy;
    toCartPage: typeof toCartPage;
    add: typeof add;
    updateCartButtons: typeof updateCartButtons;
};
declare function off(): void;
declare function add(id: any, data?: Record<string, any>): Promise<CartItem[]>;
declare function buy(id: any, data?: Record<string, any>): Promise<void>;
declare function toCartPage(open?: boolean): void;
export interface UpdateCartButtonsOptions {
    buttonSelector?: string;
    badgeSelector?: string;
}
declare function updateCartButtons(items: CartItem[], options?: UpdateCartButtonsOptions): void;
export {};
