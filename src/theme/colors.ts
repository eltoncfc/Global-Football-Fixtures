export const palette = {
  // --- IDENTIDADE (Primárias e Secundárias) ---
  primary: "#2DDB52", // Verde Campo (Principal)
  primaryDark: "#166534",
  secondary: "#0F172A", // Azul Marinho (Secundária/Headers)
  accent: "#7C3AED", // Roxo (Destaque/Premium)

  // --- CORES SÓLIDAS (Puras/Base) ---
  // Perfeitas para cartões, estados de erro e elementos fixos
  red: "#FF0000", // Vermelho Sólido (Cartão Vermelho/Live)
  yellow: "#FFFF00", // Amarelo Sólido (Cartão Amarelo)
  blue: "#0000FF", // Azul Sólido
  green: "#00FF00", // Verde Sólido
  white: "#FFFFFF", // Branco Sólido
  black: "#000000", // Preto Sólido

  // --- NEUTROS (Escala de Cinzas para UI) ---
  gray50: "#F8FAFC", // Fundo de tela (quase branco)
  gray100: "#F1F5F9", // Divisores
  gray200: "#E2E8F0", // Bordas de inputs
  gray400: "#94A3B8", // Ícones desativados
  gray600: "#475569", // Texto de apoio
  gray800: "#1E293B", // Texto principal/Títulos
  gray900: "#0F172A", // Deep Navy para contraste máximo
};

export const theme = {
  colors: {
    // MAPEAMENTO SEMÂNTICO
    background: palette.primaryDark,
    surface: palette.white,
    text: palette.gray50,
    textSecondary: palette.gray100,
    border: palette.gray200,

    // ELEMENTOS DE FUTEBOL
    cardYellow: palette.yellow,
    cardRed: palette.red,
    liveIndicator: palette.red,
    pitch: palette.primary,

    // UTILITÁRIOS
    white: palette.white,
    black: palette.black,
    error: palette.red,
    success: palette.primary,
  },
};
