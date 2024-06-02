export interface IBulkUpload {
  photos: BulkImage[];
}

export interface BulkImage {
  photo: string;
  location: string;
  date_taken: string;
  time_taken: string;
  price: string;
  event_tags: string[];
}
