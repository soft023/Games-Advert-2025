export interface Gamex {
  id: number;
  name: string;
  background_image : string;
  parent_platforms: {platform : PlatformFmt}[];
  metacritic: number;
  rating_top : number;
}
export interface GameProps {
  count: number;
  results: Gamex[];
}
export interface PlatformFmt{
  id: number;
  slug:  string;
  name : string;
}

export interface DataProps {
  count: number;
  results: Genrex[];
}

export interface Genrex{
  id: number;
  name: string;
  image_background : string;
}

export interface SortProps {
  value: string;
  label: string;
}
