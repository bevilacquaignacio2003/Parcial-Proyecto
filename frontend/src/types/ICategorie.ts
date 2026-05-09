export interface ICategorie {
  id: number;
  nombre: string;
  is_active: boolean;
  parent_id?: number | null;
  children?: ICategorie[];
}