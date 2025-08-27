import { useGlobalSearchParams, useRouter } from "expo-router";
import { useEffect, useState } from "react";

const useTheme = () => {
  const router = useRouter();
  const { colorScheme: globalColorScheme } = useGlobalSearchParams();

  const [localColorScheme, setLocalColorScheme] = useState<string>(
    (Array.isArray(globalColorScheme)
      ? globalColorScheme[0]
      : globalColorScheme) || "dark"
  );

  useEffect(() => {
    if (globalColorScheme && globalColorScheme !== localColorScheme) {
      setLocalColorScheme(
        Array.isArray(globalColorScheme)
          ? globalColorScheme[0]
          : globalColorScheme
      );
    }
  }, [globalColorScheme, localColorScheme]);

  const toggleTheme = () => {
    const newScheme = localColorScheme === "light" ? "dark" : "light";
    setLocalColorScheme(newScheme);
    router.setParams({ colorScheme: newScheme });
  };

  return { toggleTheme, colorScheme: localColorScheme };
};

export default useTheme;
