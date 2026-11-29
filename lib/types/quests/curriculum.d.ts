/**
 * The Python topics of the school course (grades 5–9) and the Python words that each topic teaches first. The
 * missions do not follow the grades: they are one course, in the order that is best to learn Python. A chapter
 * names the school topics that it fits (`Chapter.fits`), so that the teacher can pick tasks for a topic. The words
 * are the words that the course tracks: a task can use one only after a lesson of the course explains it
 * (`LessonStep.teaches`). The words come from the Python code of the topics, their tasks and their works.
 */
export interface Topic {
    /** "5-27" is grade 5, paragraph 27. */
    readonly id: string;
    readonly grade: number;
    readonly paragraph: number;
    readonly title: string;
    /**
     * Words first taught in this topic. A plain word matches a name or a method (`forward`, `x.forward`), a word that
     * starts with a dot matches only a method (`.get`), and a word in angle brackets is a form of syntax (`<list>`).
     */
    readonly words: readonly string[];
}
export declare const topics: readonly Topic[];
/** Words that no school topic teaches. The course can still teach them in a lesson. */
export declare const notTaught: readonly string[];
/** The topic with this id. The tests check that every id in the missions is known. */
export declare const topicById: (id: string) => Topic | undefined;
/** "5 кл. §27" for the map of the mission. */
export declare const topicLabel: (id: string) => string;
/**
 * Names, methods (with a dot), keywords and forms of syntax of the code: `x.get()` gives "x" and ".get",
 * `s[1:3]` gives "<slice>".
 */
export declare const featuresOf: (code: string) => ReadonlySet<string>;
/** All words that the course tracks: the words of the school topics and the words that no topic teaches. */
export declare const trackedWords: ReadonlySet<string>;
/**
 * Words of the code that the course did not explain yet: tracked words that are not in `taught`, the words of
 * the lessons before. A method `.x` is taught by "x" or ".x".
 */
export declare const unknownWords: (code: string, taught: ReadonlySet<string>) => readonly string[];
