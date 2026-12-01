import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    formSelector?: string;
};
type __VLS_ModelProps = {
    modelValue: {
        vat: string;
        title: string;
        name: string;
        carrier: string;
        address: {
            city: string;
            dist: string;
            zip: string;
            address: string;
        };
    };
};
type __VLS_PublicProps = __VLS_Props & __VLS_ModelProps;
declare const __VLS_export: DefineComponent<__VLS_PublicProps, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    "update:modelValue": (value: {
        vat: string;
        title: string;
        name: string;
        carrier: string;
        address: {
            city: string;
            dist: string;
            zip: string;
            address: string;
        };
    }) => any;
}, string, PublicProps, Readonly<__VLS_PublicProps> & Readonly<{
    "onUpdate:modelValue"?: ((value: {
        vat: string;
        title: string;
        name: string;
        carrier: string;
        address: {
            city: string;
            dist: string;
            zip: string;
            address: string;
        };
    }) => any) | undefined;
}>, {
    formSelector: string;
}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
