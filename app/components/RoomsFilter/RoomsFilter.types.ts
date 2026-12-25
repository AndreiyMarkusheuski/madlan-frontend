export type RoomOption =
  | '1'
  | '1.5'
  | '2'
  | '2.5'
  | '3'
  | '3.5'
  | '4'
  | '4.5'
  | '5'
  | '5.5'
  | '6+';

export interface RoomsFilterValue {
  rooms: RoomOption[];
  separate: boolean;
}

export interface RoomsFilterProps {
  value?: RoomsFilterValue;
  onChange?: (value: RoomsFilterValue) => void;
  label?: string;
  placeholder?: string;
  className?: string;
}