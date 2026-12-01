import { CartItem } from '../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    items: CartItem[];
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    "delete-item": (item: CartItem, index: number) => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
    "onDelete-item"?: ((item: CartItem, index: number) => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
