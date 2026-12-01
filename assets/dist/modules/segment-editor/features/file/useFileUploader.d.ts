import { MaybeRefOrGetter, ComputedRef } from 'vue';
export interface FileUploaderOptions {
    onProgress?: (progress: number) => void;
    accept?: MaybeRefOrGetter<string | string[] | undefined>;
}
export interface FileUploadOptions {
    onProgress?: (progress: number) => void;
}
export declare function useFileUploader(uploaderOptions?: FileUploaderOptions): {
    classicUpload: (uploadUrl: string, file: File, dest?: string, options?: FileUploadOptions) => Promise<string>;
    wrapClassicUpload: (uploadUrl: string, options?: FileUploadOptions) => (file: File, dest?: string) => Promise<string>;
    s3MultiPartUpload: (file: File, dest: string, options?: FileUploadOptions) => Promise<string>;
    acceptString: ComputedRef<string | undefined>;
    acceptList: ComputedRef<string[]>;
    checkFileType: (file: File) => boolean;
    cancel: () => void;
};
