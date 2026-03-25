
declare module 'gsap/SplitText' {
  export class SplitText {
    constructor(targets?: any, vars?: any);
    // Common SplitText properties used in the codebase
    public chars: any[];
    public words: any[];
    public lines: any[];
    public split?: any;
    public revert(): void;
  }

  export { SplitText };
  export default SplitText;
}

