import { Segment } from '../../../../types';
import { Ref } from 'vue';
import { UseDebounceFnReturn } from '@vueuse/shared';
export declare const useSegmentController: () => {
    autoSave: Ref<boolean, boolean>;
    saving: Ref<boolean, boolean>;
    save: (item: Segment, isNew?: boolean) => Promise<Segment>;
    reorder: UseDebounceFnReturn<(segments: Segment[]) => Promise<any>>;
    remove: (id: number) => Promise<void>;
    createEmptyChapterItem: (lessonId: number) => Segment & {
        uid: string;
    };
    createEmptySectionItem: (chapter: Segment, type: string) => Segment & {
        uid: string;
    };
    wrapSaving: <T, K extends ((...args: any[]) => any)>(callback: K, options?: boolean | {
        errorAlert?: boolean;
        minLoadingTime?: number;
    }) => (...args: Parameters<K>) => Promise<ReturnType<K>>;
    runSaving: <T>(callback: () => Promise<T>, options?: boolean | {
        errorAlert?: boolean;
        minLoadingTime?: number;
    }) => Promise<T>;
    disableAutoSave: (handler: () => any) => Promise<any>;
    deleteFile: (url: string, id: number, field: string) => Promise<void>;
};
