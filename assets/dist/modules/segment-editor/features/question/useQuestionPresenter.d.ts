import { QuestionDefine } from '../../../../types';
export declare function useQuestionPresenter(): {
    provideDefines: (defines: Record<string, QuestionDefine>) => void;
    getDefines: () => Record<string, QuestionDefine>;
    typeToTitle: (type: string) => string;
    typeToDescription: (type: string) => string;
    typeToIcon: (type: string) => string;
    scoreLimit: (score: number) => number;
};
