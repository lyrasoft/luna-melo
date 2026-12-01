type ModuleImportCallback = () => Promise<any>;
export declare function useQuestionEditComponents(): Record<string, ModuleImportCallback>;
export declare function useQuestionEditComponents(id: string, component: ModuleImportCallback): Record<string, ModuleImportCallback>;
export declare function useQuestionEditComponents(id: Record<string, ModuleImportCallback>): Record<string, ModuleImportCallback>;
export {};
