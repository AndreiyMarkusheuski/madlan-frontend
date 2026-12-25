export interface MultiSelectOption<T extends string> {
    value: T;
    label: string;
  }
  
  export interface MultiSelectProps<T extends string> {
    options: readonly MultiSelectOption<T>[];
    value: readonly T[];
    onChange: (value: T[]) => void;
    label: string;
    placeholder: string;
    formatSelection?: (count: number) => string;
    columns?: number;
    className?: string;
  }