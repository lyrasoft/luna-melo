import { QnOption } from '../../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    index: number;
};
type __VLS_ModelProps = {
    modelValue: QnOption;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    delete: (optionId: string) => any;
    "update:modelValue": (value: QnOption) => any;
    save: (option: QnOption) => any;
    setAnswer: (index: number, isAnswer: boolean) => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onDelete?: ((optionId: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: QnOption) => any) | undefined;
    onSave?: ((option: QnOption) => any) | undefined;
    onSetAnswer?: ((index: number, isAnswer: boolean) => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
