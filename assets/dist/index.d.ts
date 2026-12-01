import { useLessonCartButtons } from './modules/segment-editor/features/lesson/useLessonCartButtons';
import { App } from 'vue';
export * from './modules/segment-editor/features/lesson/useLessonCartButtons';
export * from './modules/segment-editor/features/section/useSectionEditComponents';
export * from './modules/segment-editor/features/question/useQuestionEditComponents';
export * from './types';
export declare function useMeloFrontLessons(): {
    $melo: {
        useLessonCartButtons: typeof useLessonCartButtons;
    };
};
export declare function createSegmentEditorApp(props: Record<string, any>): Promise< App<Element>>;
export declare function createMeloCartApp(props: Record<string, any>): Promise< App<Element>>;
export declare function createLessonHomeworksApp(props: Record<string, any>): Promise< App<Element>>;
export declare function createSectionHomeworkApp(props?: Record<string, any>): Promise< App<Element>>;
export declare function createSectionQuizApp(props?: Record<string, any>): Promise< App<Element>>;
