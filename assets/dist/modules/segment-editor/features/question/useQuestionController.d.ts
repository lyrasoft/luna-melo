import { Question } from '../../../../types';
import { AxiosResponse } from 'axios';
export declare function useQuestionController(): {
    getQuestions: (quizId: number) => Promise<Question<any>[]>;
    save: (data: any, isNew?: number) => Promise<Question<any>>;
    reorder: (orders: Record<number, number>) => Promise< AxiosResponse<any, any, {}, any>>;
    remove: (id: number) => Promise<void>;
    createEmptyQuestion: (lessonId: number, segmentId: number) => Partial<Question>;
};
