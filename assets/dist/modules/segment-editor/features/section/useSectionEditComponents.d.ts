type ModuleImportCallback = () => Promise<any>;
export declare function useSectionEditComponents(): Record<string, ModuleImportCallback>;
export declare function useSectionEditComponents(id: string, component: ModuleImportCallback): Record<string, ModuleImportCallback>;
export declare function useSectionEditComponents(id: Record<string, ModuleImportCallback>): Record<string, ModuleImportCallback>;
export {};
