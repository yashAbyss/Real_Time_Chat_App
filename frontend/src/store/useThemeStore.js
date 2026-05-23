import { create } from "zustand";

export const useThemeStore = create((set) => {
  // Initialize theme from localStorage
  const savedTheme = localStorage.getItem("chat-theme") || "coffee";
  document.documentElement.setAttribute("data-theme", savedTheme);
  document.body.setAttribute("data-theme", savedTheme);

  return {
    theme: savedTheme,

    setTheme: (newTheme) => {
      console.log("🎨 Changing theme to:", newTheme);
      
      // Update localStorage
      localStorage.setItem("chat-theme", newTheme);
      
      // Update DOM immediately
      document.documentElement.setAttribute("data-theme", newTheme);
      document.body.setAttribute("data-theme", newTheme);
      
      // Update Zustand state
      set({ theme: newTheme });
      
      console.log("✅ Theme changed successfully");
    },
  };
});