import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    s3Multipart?: boolean;
    uploadUrl?: string;
    dest?: (() => string) | string;
    accept?: string | string[];
    onBeforeUpload?: (file: File) => Promise<any> | any;
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {
    error: (error: unknown) => any;
    clear: () => any;
    uploaded: (url: string, file: File) => any;
    start: (file: File) => any;
    completed: () => any;
}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{
    onError?: ((error: unknown) => any) | undefined;
    onClear?: (() => any) | undefined;
    onUploaded?: ((url: string, file: File) => any) | undefined;
    onStart?: ((file: File) => any) | undefined;
    onCompleted?: (() => any) | undefined;
}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
