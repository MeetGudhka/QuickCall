
import {create} from "zustand"


export const useThemeStore = create((set)=>({
   theme: localStorage.getItem("quickcall-theme") || "dark",
   setTheme: (theme)=>{
      localStorage.setItem("quickcall-theme",theme);
      set({theme});
   },
}));