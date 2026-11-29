export interface SourceRect {
  top: number;
  left: number;
  width: number;
  height: number;
}

export interface ProjectDetailPageProps {
  isModal?: boolean;
}

export interface DetailPageLocationState {
  sourceRect?: SourceRect | null;
  from?: string;
}
