declare module '*.css' {
  interface CSSModule {
    [key: string]: string;
  }
  const cssModule: CSSModule;
  export default cssModule;
}
