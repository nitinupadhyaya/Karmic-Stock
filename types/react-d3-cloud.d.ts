declare module "react-d3-cloud" {
  import * as React from "react";

  export interface Word {
    text: string;
    value: number;
  }

  export interface WordCloudProps {
    data: Word[];
    font?: string;
    fontWeight?: string;
    rotate?: number | ((word: Word) => number);
    padding?: number;
    spiral?: "archimedean" | "rectangular";
    fontSize?: number | ((word: Word) => number);
    width?: number;
    height?: number;
    onWordClick?: (event: MouseEvent, word: Word) => void;
    onWordMouseOver?: (event: MouseEvent, word: Word) => void;
    onWordMouseOut?: (event: MouseEvent, word: Word) => void;
  }

  const WordCloud: React.FC<WordCloudProps>;
  export default WordCloud;
}


