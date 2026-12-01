type ModuleImportCallback = () => Promise<any>;
export declare function useQuestionFrontComponents(): Record<string, ModuleImportCallback>;
export declare function useQuestionFrontComponents(id: string, component: ModuleImportCallback): Record<string, ModuleImportCallback>;
export declare function useQuestionFrontComponents(id: Record<string, ModuleImportCallback>): Record<string, ModuleImportCallback>;
export {};
