import { Segment } from '../../../../types';
import { Ref, ComputedRef } from 'vue';
export declare const useSegmentEditor: () => {
    segment: Ref<Segment | undefined, Segment | undefined>;
    isChapter: ComputedRef<boolean>;
    type: ComputedRef<string | null>;
    saving: Ref<boolean, boolean>;
    isEditing: ComputedRef<false | Segment | undefined>;
    currentEditingId: ComputedRef<number | null>;
    autoSave: Ref<boolean, boolean>;
    edit: (item: Segment) => Promise<void>;
    editById: (id: number, segments: Segment[]) => Promise<void>;
    close: () => void;
    closeIfEditing: (item: Segment) => void;
    save: () => Promise<Promise<void>>;
    isActive: (segment: Segment) => boolean;
    disableAutoSave: (handler: () => any) => Promise<any>;
};
