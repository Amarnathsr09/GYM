import { createContext, useContext } from 'react';

/** `true` once the intro video has finished (or was skipped / not shown). */
export const IntroContext = createContext(true);
export const useIntroDone = () => useContext(IntroContext);
