import { QnOption, Question } from '../../../../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    question: Question;
};
type __VLS_ModelProps = {
    modelValue?: QnOption[];
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    "update:modelValue": (value: QnOption[]) => any;
    saving: () => any;
    saved: () => any;
    reorder: () => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: QnOption[]) => any) | undefined;
    onSaving?: (() => any) | undefined;
    onSaved?: (() => any) | undefined;
    onReorder?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
