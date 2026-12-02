type TextbookConcept = readonly [title: string, explanation: string]
type TextbookExample = readonly [prompt: string, strategy: string, answer: string, first: string, second: string, ...steps: string[]]
type TextbookSection = { concepts: readonly TextbookConcept[]; example: TextbookExample }

export type TextbookVolume = Record<number, Record<string, TextbookSection>>
