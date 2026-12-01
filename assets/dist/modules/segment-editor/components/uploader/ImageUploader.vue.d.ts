import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    uploadUrl?: string;
    dest?: string;
    accept?: string | string[];
    maxWidth?: any;
    aspectRatio?: any;
};
type __VLS_ModelProps = {
    modelValue?: string;
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    clear: () => any;
    uploaded: (url: string) => any;
    "update:modelValue": (value: string) => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    onClear?: (() => any) | undefined;
    onUploaded?: ((url: string) => any) | undefined;
    "onUpdate:modelValue"?: ((value: string) => any) | undefined;
}>, {
    accept: string | string[];
    maxWidth: any;
    aspectRatio: any;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
