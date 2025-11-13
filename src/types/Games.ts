export interface Gamex {
  id: number;
  name: string;
  background_image : string
}
export interface GameProps {
  count: number;
  results: Gamex[];
}