import { Segment } from '../../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    chapter: Segment;
    index: number;
};
declare function open(): void;
declare function close(): void;
declare function toggleOpen(): void;
type __VLS_ModelProps = {
    'open'?: boolean;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: DefineComponent<__VLS_PublicProps, {
    open: typeof open;
    close: typeof close;
    toggleOpen: typeof toggleOpen;
}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    delete: (chapterId: number) => any;
    "update:open": (value: boolean) => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onDelete?: ((chapterId: number) => any) | undefined;
    "onUpdate:open"?: ((value: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
