export interface Gamex {
  id: number;
  name: string;
  background_image : string;
  parent_platforms: {platform : PlatformFmt}[];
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


