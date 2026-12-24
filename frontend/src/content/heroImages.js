// Full-screen stock photos from Pexels, used until real photos are supplied. See CONTENT-TODO.md.
// `wide` is for landscape screens, `tall` for phones held upright, `thumb` for the small cards.

import homeLgAvif from '../assets/hero/home-lg.avif';
import homeMdAvif from '../assets/hero/home-md.avif';
import homeMdWebp from '../assets/hero/home-md.webp';
import homeTallAvif from '../assets/hero/home-tall.avif';
import homeTallWebp from '../assets/hero/home-tall.webp';
import homeThumbAvif from '../assets/hero/home-thumb.avif';
import homeThumbWebp from '../assets/hero/home-thumb.webp';
import driveLgAvif from '../assets/hero/drive-lg.avif';
import driveMdAvif from '../assets/hero/drive-md.avif';
import driveMdWebp from '../assets/hero/drive-md.webp';
import driveTallAvif from '../assets/hero/drive-tall.avif';
import driveTallWebp from '../assets/hero/drive-tall.webp';
import driveThumbAvif from '../assets/hero/drive-thumb.avif';
import driveThumbWebp from '../assets/hero/drive-thumb.webp';
import familyLgAvif from '../assets/hero/family-lg.avif';
import familyMdAvif from '../assets/hero/family-md.avif';
import familyMdWebp from '../assets/hero/family-md.webp';
import familyTallAvif from '../assets/hero/family-tall.avif';
import familyTallWebp from '../assets/hero/family-tall.webp';
import familyThumbAvif from '../assets/hero/family-thumb.avif';
import familyThumbWebp from '../assets/hero/family-thumb.webp';
import businessLgAvif from '../assets/hero/business-lg.avif';
import businessMdAvif from '../assets/hero/business-md.avif';
import businessMdWebp from '../assets/hero/business-md.webp';
import businessTallAvif from '../assets/hero/business-tall.avif';
import businessTallWebp from '../assets/hero/business-tall.webp';
import businessThumbAvif from '../assets/hero/business-thumb.avif';
import businessThumbWebp from '../assets/hero/business-thumb.webp';
import petsLgAvif from '../assets/hero/pets-lg.avif';
import petsMdAvif from '../assets/hero/pets-md.avif';
import petsMdWebp from '../assets/hero/pets-md.webp';
import petsTallAvif from '../assets/hero/pets-tall.avif';
import petsTallWebp from '../assets/hero/pets-tall.webp';
import petsThumbAvif from '../assets/hero/pets-thumb.avif';
import petsThumbWebp from '../assets/hero/pets-thumb.webp';

export const HERO_IMAGES = {
  home: {
    source: 'https://www.pexels.com/photo/35864627/',
    wide: { avif: `${homeMdAvif} 1280w, ${homeLgAvif} 2000w`, webp: homeMdWebp },
    tall: { avif: homeTallAvif, webp: homeTallWebp },
    thumb: { avif: homeThumbAvif, webp: homeThumbWebp },
    blur: 'data:image/webp;base64,UklGRlIAAABXRUJQVlA4IEYAAADwAQCdASoQAAoAA4BaJYwCdADM1BnN7QAA/sGkL8MK76HqbzsMaD9LiJWI5uJqjiiqgauwPHI9tqXfE+Eor1bAZWhdoAAA',
  },
  drive: {
    source: 'https://www.pexels.com/photo/17721411/',
    wide: { avif: `${driveMdAvif} 1280w, ${driveLgAvif} 2000w`, webp: driveMdWebp },
    tall: { avif: driveTallAvif, webp: driveTallWebp },
    thumb: { avif: driveThumbAvif, webp: driveThumbWebp },
    blur: 'data:image/webp;base64,UklGRkoAAABXRUJQVlA4ID4AAADwAQCdASoQAAoAA4BaJYwCsAEfbc1mL5AA/maL7NP3PMUbhb1WLiVFPkOnLV5uBDw9I56ouqSESIzv204AAA==',
  },
  family: {
    source: 'https://www.pexels.com/photo/9207532/',
    wide: { avif: `${familyMdAvif} 1280w, ${familyLgAvif} 2000w`, webp: familyMdWebp },
    tall: { avif: familyTallAvif, webp: familyTallWebp },
    thumb: { avif: familyThumbAvif, webp: familyThumbWebp },
    blur: 'data:image/webp;base64,UklGRk4AAABXRUJQVlA4IEIAAADQAQCdASoQAAoAA4BaJQBOgB6ug27gAAD+2r/ZgBfhOs6AqywGmR3bwUY3rXCQvd1nLyOZ3gXeyZi0U25OCujYAAA=',
  },
  business: {
    source: 'https://www.pexels.com/photo/10623540/',
    wide: { avif: `${businessMdAvif} 1280w, ${businessLgAvif} 2000w`, webp: businessMdWebp },
    tall: { avif: businessTallAvif, webp: businessTallWebp },
    thumb: { avif: businessThumbAvif, webp: businessThumbWebp },
    blur: 'data:image/webp;base64,UklGRmAAAABXRUJQVlA4IFQAAAAQAgCdASoQAAoAA4BaJYgCdAEYElwrYYAAAP7mtHeb4Ws70THAT2vtZpFY8PuYj75iRtLciJfntT9iGU62s7nimVFKU/jTq+U75IDF3xBO2UPYAAA=',
  },
  pets: {
    source: 'https://www.pexels.com/photo/4725932/',
    wide: { avif: `${petsMdAvif} 1280w, ${petsLgAvif} 2000w`, webp: petsMdWebp },
    tall: { avif: petsTallAvif, webp: petsTallWebp },
    thumb: { avif: petsThumbAvif, webp: petsThumbWebp },
    blur: 'data:image/webp;base64,UklGRlAAAABXRUJQVlA4IEQAAADwAQCdASoQAAoAA4BaJbACdADdHqFweAAA/tHisnwJBss2pv6K9b8lGoQirbkV1l8Ree13CTkBfp76eRuJdJN6UAAAAA==',
  },
};
