import { QuestionDefine, SectionDefine, Segment, SegmentEditorConfig } from '../../types';
import { DefineComponent, ComponentOptionsMixin, PublicProps, ComponentProvideOptions } from 'vue';
type __VLS_Props = {
    lessonId: number;
    sectionDefines: Record<string, SectionDefine>;
    questionDefines: Record<string, QuestionDefine>;
    segments: Segment[];
    config: SegmentEditorConfig;
};
declare const __VLS_export: DefineComponent<__VLS_Props, {}, {}, {}, {}, ComponentOptionsMixin, ComponentOptionsMixin, {}, string, PublicProps, Readonly<__VLS_Props> & Readonly<{}>, {}, {}, {}, {}, string, ComponentProvideOptions, false, {}, any>;
declare const _default: typeof __VLS_export;
export default _default;
