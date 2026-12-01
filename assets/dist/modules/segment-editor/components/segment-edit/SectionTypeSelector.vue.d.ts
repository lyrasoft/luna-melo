import { SectionDefine } from '../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    sectionDefines: Record<string, SectionDefine>;
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    selected: (type: string) => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
    onSelected?: ((type: string) => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
