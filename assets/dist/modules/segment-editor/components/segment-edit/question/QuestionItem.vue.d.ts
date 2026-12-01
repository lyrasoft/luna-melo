import { Question } from '../../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    item: Question;
    index: number;
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    delete: (itemId: number) => any;
    save: (item: Question<any>) => any;
    saving: () => any;
    edit: (item: Question<any>) => any;
    saved: () => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
    onDelete?: ((itemId: number) => any) | undefined;
    onSave?: ((item: Question<any>) => any) | undefined;
    onSaving?: (() => any) | undefined;
    onEdit?: ((item: Question<any>) => any) | undefined;
    onSaved?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
