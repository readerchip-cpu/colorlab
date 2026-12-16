import type { PersonalColorType } from '@/types';

export interface CelebrityEntry {
  id: string;
  name: string;
  profession: string;
}

const CELEBRITY_DB: Record<PersonalColorType, CelebrityEntry[]> = {
  '봄 라이트': [
    { id: 'iu',            name: 'IU',              profession: 'Singer & actress' },
    { id: 'park-boyoung',  name: 'Park Bo-young',   profession: 'Actress' },
    { id: 'jung-chaeyeon', name: 'Jung Chae-yeon',  profession: 'Singer & actress' },
    { id: 'han-jimin',     name: 'Han Ji-min',      profession: 'Actress' },
  ],
  '봄 브라이트': [
    { id: 'karina',       name: 'Karina (aespa)',  profession: 'Singer' },
    { id: 'winter',       name: 'Winter (aespa)',  profession: 'Singer' },
    { id: 'park-eunbin',  name: 'Park Eun-bin',    profession: 'Actress' },
    { id: 'kim-yoojung',  name: 'Kim Yoo-jung',    profession: 'Actress' },
  ],
  '여름 라이트': [
    { id: 'kim-dami',    name: 'Kim Da-mi',    profession: 'Actress' },
    { id: 'kim-jiwon',   name: 'Kim Ji-won',   profession: 'Actress' },
    { id: 'park-soi',    name: 'Park So-yi',   profession: 'Actress' },
    { id: 'chae-subin',  name: 'Chae Soo-bin', profession: 'Actress' },
  ],
  '여름 뮤트': [
    { id: 'han-sohee',    name: 'Han So-hee',    profession: 'Actress' },
    { id: 'jung-yoomi',   name: 'Jung Yu-mi',    profession: 'Actress' },
    { id: 'song-hyekyo',  name: 'Song Hye-kyo',  profession: 'Actress' },
    { id: 'lee-eunsaem',  name: 'Lee Eun-saem',  profession: 'Model' },
  ],
  '가을 뮤트': [
    { id: 'kim-taeri',      name: 'Kim Tae-ri',      profession: 'Actress' },
    { id: 'park-seojun',    name: 'Park Seo-joon',   profession: 'Actor' },
    { id: 'han-yeseul',     name: 'Han Ye-seul',     profession: 'Actress' },
    { id: 'lee-sungkyung',  name: 'Lee Sung-kyung',  profession: 'Actress & model' },
  ],
  '가을 딥': [
    { id: 'jeon-jihyun',  name: 'Jun Ji-hyun',   profession: 'Actress' },
    { id: 'kim-heeae',    name: 'Kim Hee-ae',    profession: 'Actress' },
    { id: 'gong-hyojin',  name: 'Gong Hyo-jin',  profession: 'Actress' },
  ],
  '겨울 브라이트': [
    { id: 'jennie',       name: 'Jennie (BLACKPINK)', profession: 'Singer' },
    { id: 'cha-eunwoo',   name: 'Cha Eun-woo',        profession: 'Singer & actor' },
    { id: 'lee-dohyun',   name: 'Lee Do-hyun',        profession: 'Actor' },
  ],
  '겨울 딥': [
    { id: 'kim-hyesoo',   name: 'Kim Hye-soo',    profession: 'Actress' },
    { id: 'song-joongki', name: 'Song Joong-ki',  profession: 'Actor' },
    { id: 'kim-dami-deep', name: 'Kim Da-mi',     profession: 'Actress' },
  ],
};

export function getCelebritiesByType(colorType: PersonalColorType): CelebrityEntry[] {
  return CELEBRITY_DB[colorType] ?? [];
}
