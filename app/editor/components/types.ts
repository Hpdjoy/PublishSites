export interface BlockStyle {
  fontFamily?: string;
  fontSize?: string;
  fontWeight?: string;
  fontStyle?: string;
  textDecoration?: string;
  textTransform?: string;
  color?: string;
  backgroundColor?: string;
  textAlign?: string;
  lineHeight?: string;
  letterSpacing?: string;
  padding?: string;
  margin?: string;
  borderRadius?: string;
  borderWidth?: string;
  borderColor?: string;
  borderStyle?: string;
  opacity?: string;
  maxWidth?: string;
}

export interface BlockSettings {
  x: number;
  y: number;
  width: number | string;
  height: number | string;
  zIndex: number;
}

export interface Block {
  id: string;
  type: string;
  data: Record<string, any>;
  style?: BlockStyle;
  settings: BlockSettings;
}

export interface PageSettings {
  backgroundColor?: string;
  backgroundImage?: string;
  backgroundSize?: string;
  fontFamily?: string;
}
