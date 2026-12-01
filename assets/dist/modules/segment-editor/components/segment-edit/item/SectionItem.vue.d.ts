import { Segment } from '../../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    section: Segment;
    chapterIndex: number;
    sectionIndex: number;
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    delete: (sectionId: number) => any;
    save: (section: Segment) => any;
    edit: (section: Segment, sectionIndex: number) => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
    onDelete?: ((sectionId: number) => any) | undefined;
    onSave?: ((section: Segment) => any) | undefined;
    onEdit?: ((section: Segment, sectionIndex: number) => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
